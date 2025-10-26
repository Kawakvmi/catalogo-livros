const API_BASE = 'https://crudcrud.com/api/31bda03a912c4db9b3a58940b8e59832'
const RESOURCE = 'books'

export const endpoints = {
  list: () => `${API_BASE}/${RESOURCE}`,
  create: () => `${API_BASE}/${RESOURCE}`,
  delete: (id: string) => `${API_BASE}/${RESOURCE}/${id}`,
  update: (id: string) => `${API_BASE}/${RESOURCE}/${id}`,
}

export async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`)
  return res.json() as Promise<T>
}

export async function apiPost<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`POST ${url} -> ${res.status}`)
  return res.json() as Promise<T>
}

export async function apiDelete(url: string): Promise<void> {
  const res = await fetch(url, { method: 'DELETE' })
  if (!res.ok) throw new Error(`DELETE ${url} -> ${res.status}`)
}

export async function apiPut<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`PUT ${url} -> ${res.status}`)
  // crudcrud normalmente não retorna JSON no PUT; retornamos o body tipado
  return body as T
}
