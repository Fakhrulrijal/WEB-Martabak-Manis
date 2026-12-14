const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'martabak_admin_token';

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setAdminToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const { auth = false, headers = {}, body, ...rest } = options;
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (auth) {
    const token = getAdminToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...rest,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    const err = new Error('Tidak dapat terhubung ke server. Pastikan backend aktif.');
    err.status = 0;
    throw err;
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const errMsg =
      payload?.errors?.length > 0
        ? payload.errors.join(' ')
        : payload?.message || `Permintaan gagal (HTTP ${response.status}).`;
    const err = new Error(errMsg);
    err.status = response.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export const api = {
  getProducts(params = {}) {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.available !== undefined) qs.set('available', String(params.available));
    if (params.search) qs.set('search', params.search);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/api/products${query}`);
  },
  getProductById(id) {
    return request(`/api/products/${id}`);
  },
  createProduct(data) {
    return request('/api/products', { method: 'POST', auth: true, body: data });
  },
  updateProduct(id, data) {
    return request(`/api/products/${id}`, { method: 'PUT', auth: true, body: data });
  },
  updateProductAvailability(id, is_available) {
    return request(`/api/products/${id}/availability`, {
      method: 'PATCH',
      auth: true,
      body: { is_available },
    });
  },
  deleteProduct(id) {
    return request(`/api/products/${id}`, { method: 'DELETE', auth: true });
  },
  createOrder(data) {
    return request('/api/orders', { method: 'POST', body: data });
  },
  trackOrder(orderCode) {
    return request(`/api/orders/track/${encodeURIComponent(orderCode)}`);
  },
  getOrders(params = {}) {
    const qs = new URLSearchParams();
    if (params.status) qs.set('status', params.status);
    if (params.search) qs.set('search', params.search);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/api/orders${query}`, { auth: true });
  },
  getOrderById(id) {
    return request(`/api/orders/${id}`, { auth: true });
  },
  updateOrderStatus(id, status) {
    return request(`/api/orders/${id}/status`, {
      method: 'PATCH',
      auth: true,
      body: { status },
    });
  },
  loginAdmin(username, password) {
    return request('/api/auth/login', {
      method: 'POST',
      body: { username, password },
    });
  },
  getAdminMe() {
    return request('/api/auth/me', { auth: true });
  },
};
