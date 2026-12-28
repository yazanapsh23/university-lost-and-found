const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('accessToken');
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) };
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) { localStorage.removeItem('accessToken'); localStorage.removeItem('currentUser'); }
    throw new Error(payload.error || `Request failed (${response.status})`);
  }
  return payload;
}
export function queryString(values = {}) {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => { if (value !== undefined && value !== null && String(value).trim() !== '') params.set(key, value); });
  const result = params.toString();
  return result ? `?${result}` : '';
}
