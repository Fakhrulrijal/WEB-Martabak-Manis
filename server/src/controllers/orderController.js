const crypto = require('crypto');
const { pool } = require('../config/db');

const VALID_ORDER_STATUSES = [
  'Menunggu Konfirmasi',
  'Pesanan Dikonfirmasi',
  'Sedang Dibuat',
  'Siap Dikirim',
  'Dalam Perjalanan',
  'Pesanan Selesai',
  'Dibatalkan',
];

function parsePositiveId(rawId) {
  if (typeof rawId !== 'string' || !/^\d+$/.test(rawId)) {
    return null;
  }
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function generateOrderCode() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `MTB-${yyyy}${mm}${dd}-${randomPart}`;
}

/**
 * Memvalidasi payload pembuatan pesanan pelanggan.
 * Menggabungkan item dengan product_id yang sama agar sesuai constraint UNIQUE (order_id, product_id).
 */
function validateOrderPayload(body) {
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      errors: ['Body request harus berupa objek JSON yang valid.'],
      data: null,
    };
  }

  const {
    customer_name,
    whatsapp_number,
    desa,
    dusun,
    rt,
    latitude,
    longitude,
    notes,
    items,
  } = body;

  const cleanName = typeof customer_name === 'string' ? customer_name.trim() : '';
  if (!cleanName) {
    errors.push('Nama pelanggan wajib diisi.');
  } else if (cleanName.length > 100) {
    errors.push('Nama pelanggan maksimal 100 karakter.');
  }

  const cleanWhatsapp =
    typeof whatsapp_number === 'string' ? whatsapp_number.trim() : '';
  if (!cleanWhatsapp) {
    errors.push('Nomor WhatsApp wajib diisi.');
  } else if (cleanWhatsapp.length > 20 || !/^[0-9+\-\s]{8,20}$/.test(cleanWhatsapp)) {
    errors.push('Format nomor WhatsApp tidak valid (8-20 karakter angka).');
  }

  const cleanDesa = typeof desa === 'string' ? desa.trim() : '';
  if (!cleanDesa) {
    errors.push('Nama desa wajib diisi.');
  } else if (cleanDesa.length > 100) {
    errors.push('Nama desa maksimal 100 karakter.');
  }

  const cleanDusun = typeof dusun === 'string' ? dusun.trim() : '';
  if (!cleanDusun) {
    errors.push('Nama dusun wajib diisi.');
  } else if (cleanDusun.length > 100) {
    errors.push('Nama dusun maksimal 100 karakter.');
  }

  const cleanRt = typeof rt === 'string' ? rt.trim() : '';
  if (!cleanRt) {
    errors.push('Nomor RT wajib diisi.');
  } else if (cleanRt.length > 10) {
    errors.push('Nomor RT maksimal 10 karakter.');
  }

  if (
    typeof latitude !== 'number' ||
    !Number.isFinite(latitude) ||
    latitude < -90 ||
    latitude > 90
  ) {
    errors.push('Latitude wajib berupa angka koordinat antara -90 sampai 90.');
  }

  if (
    typeof longitude !== 'number' ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > 180
  ) {
    errors.push('Longitude wajib berupa angka koordinat antara -180 sampai 180.');
  }

  let cleanNotes = null;
  if (notes !== undefined && notes !== null) {
    if (typeof notes !== 'string') {
      errors.push('Catatan pesanan harus berupa teks atau null.');
    } else {
      const trimmedNotes = notes.trim();
      cleanNotes = trimmedNotes.length > 0 ? trimmedNotes : null;
    }
  }

  const mergedItems = new Map();
  if (!Array.isArray(items) || items.length === 0) {
    errors.push('Pesanan harus berisi minimal 1 produk.');
  } else {
    items.forEach((item, index) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        errors.push(`Item ke-${index + 1} tidak valid.`);
        return;
      }

      const { product_id, quantity } = item;
      if (
        typeof product_id !== 'number' ||
        !Number.isSafeInteger(product_id) ||
        product_id <= 0
      ) {
        errors.push(`Item ke-${index + 1}: product_id harus bilangan bulat positif.`);
        return;
      }

      if (
        typeof quantity !== 'number' ||
        !Number.isSafeInteger(quantity) ||
        quantity <= 0
      ) {
        errors.push(`Item ke-${index + 1}: quantity harus bilangan bulat minimal 1.`);
        return;
      }

      const prevQty = mergedItems.get(product_id) || 0;
      mergedItems.set(product_id, prevQty + quantity);
    });
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  return {
    errors: [],
    data: {
      customer_name: cleanName,
      whatsapp_number: cleanWhatsapp,
      desa: cleanDesa,
      dusun: cleanDusun,
      rt: cleanRt,
      latitude: Number(latitude.toFixed(7)),
      longitude: Number(longitude.toFixed(7)),
      notes: cleanNotes,
      items: Array.from(mergedItems.entries()).map(([product_id, quantity]) => ({
        product_id,
        quantity,
      })),
    },
  };
}

/**
 * POST /api/orders
 * Membuat pesanan baru (publik, tanpa login pelanggan) dalam satu transaksi SQL.
 * Harga dihitung ulang di server berdasarkan tabel products.
 */
async function createOrder(req, res) {
  const { errors, data } = validateOrderPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Data pesanan tidak valid.',
      errors,
    });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const productIds = data.items.map((item) => item.product_id);
    const productResult = await client.query(
      `SELECT id, name, price, is_available FROM products WHERE id = ANY($1::int[])`,
      [productIds]
    );

    const productMap = new Map(
      productResult.rows.map((product) => [product.id, product])
    );

    const missingIds = productIds.filter((id) => !productMap.has(id));
    if (missingIds.length > 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({
        status: 'error',
        message: `Produk dengan ID ${missingIds.join(', ')} tidak ditemukan.`,
      });
    }

    const unavailableNames = [];
    const preparedItems = [];
    let totalAmount = 0;

    for (const item of data.items) {
      const product = productMap.get(item.product_id);
      if (!product.is_available) {
        unavailableNames.push(product.name);
        continue;
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;
      preparedItems.push({
        product_id: product.id,
        product_name: product.name,
        unit_price: product.price,
        quantity: item.quantity,
        subtotal,
      });
    }

    if (unavailableNames.length > 0) {
      await client.query('ROLLBACK');
      return res.status(409).json({
        status: 'error',
        message: `Produk berikut sedang tidak tersedia: ${unavailableNames.join(', ')}.`,
      });
    }

    const orderCode = generateOrderCode();

    const orderInsertResult = await client.query(
      `
        INSERT INTO orders (
          order_code, customer_name, whatsapp_number,
          desa, dusun, rt, latitude, longitude,
          notes, total_amount, status
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'Menunggu Konfirmasi')
        RETURNING id, order_code, customer_name, whatsapp_number, desa, dusun, rt,
                  latitude, longitude, notes, total_amount, status, created_at, updated_at
      `,
      [
        orderCode,
        data.customer_name,
        data.whatsapp_number,
        data.desa,
        data.dusun,
        data.rt,
        data.latitude,
        data.longitude,
        data.notes,
        totalAmount,
      ]
    );

    const createdOrder = orderInsertResult.rows[0];
    const insertedItems = [];

    for (const item of preparedItems) {
      const itemResult = await client.query(
        `
          INSERT INTO order_items (
            order_id, product_id, product_name, unit_price, quantity, subtotal
          )
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING id, order_id, product_id, product_name, unit_price, quantity, subtotal
        `,
        [
          createdOrder.id,
          item.product_id,
          item.product_name,
          item.unit_price,
          item.quantity,
          item.subtotal,
        ]
      );
      insertedItems.push(itemResult.rows[0]);
    }

    await client.query('COMMIT');

    return res.status(201).json({
      status: 'ok',
      message: 'Pesanan berhasil dibuat.',
      data: {
        ...createdOrder,
        items: insertedItems,
      },
    });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('Error createOrder:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat membuat pesanan.',
    });
  } finally {
    client.release();
  }
}

/**
 * GET /api/orders/track/:orderCode
 * Melacak status pesanan pelanggan tanpa login menggunakan kode pesanan.
 */
async function trackOrderByCode(req, res) {
  const orderCode =
    typeof req.params.orderCode === 'string' ? req.params.orderCode.trim() : '';

  if (!orderCode) {
    return res.status(400).json({
      status: 'error',
      message: 'Kode pesanan wajib diisi.',
    });
  }

  try {
    const orderResult = await pool.query(
      `
        SELECT id, order_code, customer_name, desa, dusun, rt,
               notes, total_amount, status, created_at, updated_at
        FROM orders
        WHERE order_code = $1
      `,
      [orderCode]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Pesanan dengan kode "${orderCode}" tidak ditemukan.`,
      });
    }

    const order = orderResult.rows[0];
    const itemsResult = await pool.query(
      `
        SELECT id, product_id, product_name, unit_price, quantity, subtotal
        FROM order_items
        WHERE order_id = $1
        ORDER BY id ASC
      `,
      [order.id]
    );

    return res.json({
      status: 'ok',
      message: 'Status pesanan berhasil ditemukan.',
      data: {
        ...order,
        items: itemsResult.rows,
      },
    });
  } catch (error) {
    console.error('Error trackOrderByCode:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat melacak pesanan.',
    });
  }
}

/**
 * GET /api/orders (Khusus Admin)
 * Mengambil seluruh daftar pesanan beserta rincian itemnya.
 * Mendukung filter ?status=... dan ?search=...
 */
async function getAllOrders(req, res) {
  try {
    const { status, search } = req.query;
    const conditions = [];
    const values = [];

    if (status !== undefined && String(status).trim().length > 0) {
      const cleanStatus = String(status).trim();
      if (!VALID_ORDER_STATUSES.includes(cleanStatus)) {
        return res.status(400).json({
          status: 'error',
          message: 'Filter status pesanan tidak valid.',
        });
      }
      values.push(cleanStatus);
      conditions.push(`o.status = $${values.length}`);
    }

    if (search !== undefined && String(search).trim().length > 0) {
      values.push(`%${String(search).trim()}%`);
      conditions.push(
        `(o.order_code ILIKE $${values.length} OR o.customer_name ILIKE $${values.length} OR o.whatsapp_number ILIKE $${values.length} OR o.desa ILIKE $${values.length})`
      );
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const query = `
      SELECT o.id, o.order_code, o.customer_name, o.whatsapp_number,
             o.desa, o.dusun, o.rt, o.latitude, o.longitude,
             o.notes, o.total_amount, o.status, o.created_at, o.updated_at,
             COALESCE(
               json_agg(
                 json_build_object(
                   'id', oi.id,
                   'product_id', oi.product_id,
                   'product_name', oi.product_name,
                   'unit_price', oi.unit_price,
                   'quantity', oi.quantity,
                   'subtotal', oi.subtotal
                 ) ORDER BY oi.id ASC
               ) FILTER (WHERE oi.id IS NOT NULL),
               '[]'
             ) AS items
      FROM orders o
      LEFT JOIN order_items oi ON oi.order_id = o.id
      ${whereClause}
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `;

    const result = await pool.query(query, values);

    return res.json({
      status: 'ok',
      message: 'Daftar pesanan berhasil diambil.',
      total: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error('Error getAllOrders:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat mengambil daftar pesanan.',
    });
  }
}

/**
 * GET /api/orders/:id (Khusus Admin)
 * Mengambil detail satu pesanan beserta rincian itemnya.
 */
async function getOrderById(req, res) {
  const orderId = parsePositiveId(req.params.id);
  if (!orderId) {
    return res.status(400).json({
      status: 'error',
      message: 'ID pesanan harus berupa bilangan bulat positif.',
    });
  }

  try {
    const orderResult = await pool.query(
      `
        SELECT id, order_code, customer_name, whatsapp_number,
               desa, dusun, rt, latitude, longitude,
               notes, total_amount, status, created_at, updated_at
        FROM orders
        WHERE id = $1
      `,
      [orderId]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Pesanan dengan ID ${orderId} tidak ditemukan.`,
      });
    }

    const itemsResult = await pool.query(
      `
        SELECT id, order_id, product_id, product_name, unit_price, quantity, subtotal
        FROM order_items
        WHERE order_id = $1
        ORDER BY id ASC
      `,
      [orderId]
    );

    return res.json({
      status: 'ok',
      message: 'Detail pesanan berhasil diambil.',
      data: {
        ...orderResult.rows[0],
        items: itemsResult.rows,
      },
    });
  } catch (error) {
    console.error('Error getOrderById:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat mengambil detail pesanan.',
    });
  }
}

/**
 * PATCH /api/orders/:id/status (Khusus Admin)
 * Memperbarui status pesanan ke salah satu dari 7 status resmi.
 */
async function updateOrderStatus(req, res) {
  const orderId = parsePositiveId(req.params.id);
  if (!orderId) {
    return res.status(400).json({
      status: 'error',
      message: 'ID pesanan harus berupa bilangan bulat positif.',
    });
  }

  if (
    !req.body ||
    typeof req.body !== 'object' ||
    Array.isArray(req.body) ||
    typeof req.body.status !== 'string' ||
    !VALID_ORDER_STATUSES.includes(req.body.status)
  ) {
    return res.status(400).json({
      status: 'error',
      message: `Status pesanan harus salah satu dari: ${VALID_ORDER_STATUSES.join(', ')}.`,
    });
  }

  try {
    const result = await pool.query(
      `
        UPDATE orders
        SET status = $1,
            updated_at = NOW()
        WHERE id = $2
        RETURNING id, order_code, customer_name, status, updated_at
      `,
      [req.body.status, orderId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Pesanan dengan ID ${orderId} tidak ditemukan.`,
      });
    }

    return res.json({
      status: 'ok',
      message: 'Status pesanan berhasil diperbarui.',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error updateOrderStatus:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat memperbarui status pesanan.',
    });
  }
}

module.exports = {
  VALID_ORDER_STATUSES,
  createOrder,
  trackOrderByCode,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
