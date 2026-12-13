const { pool } = require('../config/db');

const VALID_CATEGORIES = ['kombinasi', 'nonkombinasi'];

/**
 * Memvalidasi parameter ID agar berupa bilangan bulat positif.
 * Mengembalikan angka ID jika valid, atau null jika tidak valid.
 */
function parsePositiveId(rawId) {
  if (typeof rawId !== 'string' || !/^\d+$/.test(rawId)) {
    return null;
  }
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/**
 * Memvalidasi dan menormalkan payload produk untuk POST dan PUT.
 * Mengembalikan { errors, data }.
 */
function validateProductPayload(body) {
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      errors: ['Body request harus berupa objek JSON yang valid.'],
      data: null,
    };
  }

  const { name, category, description, price, image_url, is_available } = body;

  let cleanName = '';
  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Nama produk wajib diisi.');
  } else {
    cleanName = name.trim();
    if (cleanName.length > 120) {
      errors.push('Nama produk maksimal 120 karakter.');
    }
  }

  if (typeof category !== 'string' || !VALID_CATEGORIES.includes(category)) {
    errors.push("Kategori hanya boleh 'kombinasi' atau 'nonkombinasi'.");
  }

  if (
    typeof price !== 'number' ||
    !Number.isSafeInteger(price) ||
    price < 0 ||
    price > 2147483647
  ) {
    errors.push(
      'Harga harus berupa bilangan bulat antara 0 sampai 2147483647.'
    );
  }

  let cleanDescription = '';
  if (description !== undefined) {
    if (typeof description !== 'string') {
      errors.push('Deskripsi produk harus berupa teks.');
    } else {
      cleanDescription = description.trim();
    }
  }

  let cleanImageUrl = null;
  if (image_url !== undefined && image_url !== null) {
    if (typeof image_url !== 'string') {
      errors.push('image_url harus berupa teks atau null.');
    } else {
      const trimmedUrl = image_url.trim();
      cleanImageUrl = trimmedUrl.length > 0 ? trimmedUrl : null;
    }
  }

  let cleanIsAvailable = true;
  if (is_available !== undefined) {
    if (typeof is_available !== 'boolean') {
      errors.push('is_available harus berupa boolean (true atau false).');
    } else {
      cleanIsAvailable = is_available;
    }
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  return {
    errors: [],
    data: {
      name: cleanName,
      category,
      description: cleanDescription,
      price,
      image_url: cleanImageUrl,
      is_available: cleanIsAvailable,
    },
  };
}

/**
 * GET /api/products
 * Mengambil seluruh daftar produk, dengan dukungan filter opsional:
 * ?category=kombinasi|nonkombinasi, ?available=true|false, dan ?search=kata
 */
async function getAllProducts(req, res) {
  try {
    const { category, available, search } = req.query;
    const conditions = [];
    const values = [];

    if (category !== undefined) {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({
          status: 'error',
          message: "Filter category hanya boleh 'kombinasi' atau 'nonkombinasi'.",
        });
      }
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }

    if (available !== undefined) {
      if (available !== 'true' && available !== 'false') {
        return res.status(400).json({
          status: 'error',
          message: "Filter available hanya boleh 'true' atau 'false'.",
        });
      }
      values.push(available === 'true');
      conditions.push(`is_available = $${values.length}`);
    }

    if (search !== undefined && String(search).trim().length > 0) {
      values.push(`%${String(search).trim()}%`);
      conditions.push(`name ILIKE $${values.length}`);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const query = `
      SELECT id, name, category, description, price, image_url, is_available, created_at, updated_at
      FROM products
      ${whereClause}
      ORDER BY id ASC
    `;

    const result = await pool.query(query, values);

    return res.json({
      status: 'ok',
      message: 'Daftar produk berhasil diambil.',
      total: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error('Error getAllProducts:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat mengambil daftar produk.',
    });
  }
}

/**
 * GET /api/products/:id
 * Mengambil detail satu produk berdasarkan ID.
 */
async function getProductById(req, res) {
  const productId = parsePositiveId(req.params.id);
  if (!productId) {
    return res.status(400).json({
      status: 'error',
      message: 'ID produk harus berupa bilangan bulat positif.',
    });
  }

  try {
    const query = `
      SELECT id, name, category, description, price, image_url, is_available, created_at, updated_at
      FROM products
      WHERE id = $1
    `;
    const result = await pool.query(query, [productId]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Produk dengan ID ${productId} tidak ditemukan.`,
      });
    }

    return res.json({
      status: 'ok',
      message: 'Detail produk berhasil diambil.',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error getProductById:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat mengambil detail produk.',
    });
  }
}

/**
 * POST /api/products
 * Menambahkan produk baru ke tabel products.
 * CATATAN KEAMANAN: Endpoint tulis ini sementara terbuka untuk pengujian lokal.
 * Wajib dipasangi middleware autentikasi admin sebelum deployment.
 */
async function createProduct(req, res) {
  const { errors, data } = validateProductPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Data produk tidak valid.',
      errors,
    });
  }

  try {
    const query = `
      INSERT INTO products (name, category, description, price, image_url, is_available)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, name, category, description, price, image_url, is_available, created_at, updated_at
    `;
    const values = [
      data.name,
      data.category,
      data.description,
      data.price,
      data.image_url,
      data.is_available,
    ];

    const result = await pool.query(query, values);

    return res.status(201).json({
      status: 'ok',
      message: 'Produk berhasil ditambahkan.',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error createProduct:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat menambahkan produk.',
    });
  }
}

/**
 * PUT /api/products/:id
 * Mengubah data produk dan memperbarui kolom updated_at.
 * CATATAN KEAMANAN: Wajib dipasangi middleware autentikasi admin sebelum deployment.
 */
async function updateProduct(req, res) {
  const productId = parsePositiveId(req.params.id);
  if (!productId) {
    return res.status(400).json({
      status: 'error',
      message: 'ID produk harus berupa bilangan bulat positif.',
    });
  }

  const { errors, data } = validateProductPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Data produk tidak valid.',
      errors,
    });
  }

  try {
    const query = `
      UPDATE products
      SET name = $1,
          category = $2,
          description = $3,
          price = $4,
          image_url = $5,
          is_available = $6,
          updated_at = NOW()
      WHERE id = $7
      RETURNING id, name, category, description, price, image_url, is_available, created_at, updated_at
    `;
    const values = [
      data.name,
      data.category,
      data.description,
      data.price,
      data.image_url,
      data.is_available,
      productId,
    ];

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Produk dengan ID ${productId} tidak ditemukan.`,
      });
    }

    return res.json({
      status: 'ok',
      message: 'Produk berhasil diperbarui.',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error updateProduct:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat memperbarui produk.',
    });
  }
}

/**
 * PATCH /api/products/:id/availability
 * Mengaktifkan atau menonaktifkan status ketersediaan produk (is_available)
 * dan memperbarui updated_at.
 * CATATAN KEAMANAN: Wajib dipasangi middleware autentikasi admin sebelum deployment.
 */
async function updateProductAvailability(req, res) {
  const productId = parsePositiveId(req.params.id);
  if (!productId) {
    return res.status(400).json({
      status: 'error',
      message: 'ID produk harus berupa bilangan bulat positif.',
    });
  }

  if (
    !req.body ||
    typeof req.body !== 'object' ||
    Array.isArray(req.body) ||
    typeof req.body.is_available !== 'boolean'
  ) {
    return res.status(400).json({
      status: 'error',
      message: 'Field is_available wajib diisi dengan nilai boolean (true atau false).',
    });
  }

  const { is_available } = req.body;

  try {
    const query = `
      UPDATE products
      SET is_available = $1,
          updated_at = NOW()
      WHERE id = $2
      RETURNING id, name, is_available, updated_at
    `;
    const result = await pool.query(query, [is_available, productId]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Produk dengan ID ${productId} tidak ditemukan.`,
      });
    }

    return res.json({
      status: 'ok',
      message: is_available
        ? 'Produk berhasil diaktifkan.'
        : 'Produk berhasil dinonaktifkan.',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error updateProductAvailability:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat mengubah ketersediaan produk.',
    });
  }
}

/**
 * DELETE /api/products/:id
 * Menghapus produk jika belum pernah digunakan dalam order_items.
 * Jika sudah digunakan (ON DELETE RESTRICT -> kode PostgreSQL 23503),
 * mengembalikan HTTP 409 Conflict.
 * CATATAN KEAMANAN: Wajib dipasangi middleware autentikasi admin sebelum deployment.
 */
async function deleteProduct(req, res) {
  const productId = parsePositiveId(req.params.id);
  if (!productId) {
    return res.status(400).json({
      status: 'error',
      message: 'ID produk harus berupa bilangan bulat positif.',
    });
  }

  try {
    const query = `
      DELETE FROM products
      WHERE id = $1
      RETURNING id, name
    `;
    const result = await pool.query(query, [productId]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `Produk dengan ID ${productId} tidak ditemukan.`,
      });
    }

    return res.json({
      status: 'ok',
      message: 'Produk berhasil dihapus.',
      data: result.rows[0],
    });
  } catch (error) {
    if (error.code === '23503') {
      return res.status(409).json({
        status: 'error',
        message:
          'Produk tidak dapat dihapus karena sudah tercatat dalam riwayat pesanan. Silakan nonaktifkan produk jika tidak lagi dijual.',
      });
    }

    console.error('Error deleteProduct:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat menghapus produk.',
    });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  updateProductAvailability,
  deleteProduct,
};
