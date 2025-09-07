const BASE_URL = 'https://dummyjson.com'

async function http(method, path, body, { delay } = {}) {
  const q = delay ? (path.includes('?') ? `&delay=${delay}` : `?delay=${delay}`) : ''
  const res = await fetch(`${BASE_URL}${path}${q}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.json()
}

export function getProducts({ limit = 10, skip = 0, q = '', category, delay } = {}) {
  // DummyJSON API v1:
  // - /products?limit=&skip=
  // - /products/search?q=&limit=&skip=
  // - /products/category/{category}?limit=&skip=
  // Prefer server-side search when q is provided; otherwise fetch by category; fall back to all products.
  let path
  if (q) {
    path = `/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
  } else if (category) {
    path = `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
  } else {
    path = `/products?limit=${limit}&skip=${skip}`
  }
  return http('GET', path, undefined, { delay })
}

export function addProduct(data, { delay } = {}) {
  return http('POST', '/products/add', data, { delay })
}

export function updateProduct(id, data, { delay } = {}) {
  return http('PUT', `/products/${id}`, data, { delay })
}

export function deleteProduct(id, { delay } = {}) {
  return http('DELETE', `/products/${id}`, undefined, { delay })
}

export function getCategories({ delay } = {}) {
  return http('GET', '/products/categories', undefined, { delay })
}
