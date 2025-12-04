
const BASE = process.env.REACT_APP_API_BASE || 'https://6924fc0082b59600d721f80a.mockapi.io';

export async function getProducts(q='') {
  const url = new URL(`${BASE}/products`);
  if(q) url.searchParams.set('search', q);
  const res = await fetch(url.toString());
  if(!res.ok) throw new Error('Error fetching products');
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if(!res.ok) throw new Error('Error fetching product');
  return res.json();
}

export async function createProduct(data) {
  const res = await fetch(`${BASE}/products`, { method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
  if(!res.ok) throw new Error('Error creating product');
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${BASE}/products/${id}`, { method: 'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
  if(!res.ok) throw new Error('Error updating product');
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`, { method: 'DELETE' });
  if(!res.ok) throw new Error('Error deleting product');
  return res.json();
}
