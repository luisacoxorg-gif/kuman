const BASE = import.meta.env.VITE_API_URL || '/api';
// When the API is on another domain (production), set VITE_SERVER_URL=https://your-api.com
const SERVER = import.meta.env.VITE_SERVER_URL || '';

const getToken = () => localStorage.getItem('token');

function expireSession() {
  localStorage.removeItem('token');
  window.location.href = '/login';
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && auth) expireSession();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

async function uploadImage(file) {
  const fd = new FormData();
  fd.append('image', file);
  const res = await fetch(`${BASE}/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: fd,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) expireSession();
  if (!res.ok) throw new Error(data.message || 'Upload failed');
  return data.url;
}

// turns "/uploads/abc.png" into a full URL when the API lives on another domain
export const assetUrl = (url) => (url && url.startsWith('/uploads') ? SERVER + url : url || '');

export const api = {
  // projects
  getProjects: () => request('/projects'),
  createProject: (p) => request('/projects', { method: 'POST', body: p, auth: true }),
  updateProject: (id, p) => request(`/projects/${id}`, { method: 'PUT', body: p, auth: true }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE', auth: true }),

  // contact
  sendMessage: (m) => request('/contact', { method: 'POST', body: m }),
  getMessages: () => request('/contact', { auth: true }),
  deleteMessage: (id) => request(`/contact/${id}`, { method: 'DELETE', auth: true }),

  // experience & education
  getTimeline: (type = '') => request(`/timeline${type ? `?type=${type}` : ''}`),
  createTimeline: (t) => request('/timeline', { method: 'POST', body: t, auth: true }),
  updateTimeline: (id, t) => request(`/timeline/${id}`, { method: 'PUT', body: t, auth: true }),
  deleteTimeline: (id) => request(`/timeline/${id}`, { method: 'DELETE', auth: true }),

  // blog
  getPosts: (query = '') => request(`/posts${query}`),
  getPost: (slug) => request(`/posts/${encodeURIComponent(slug)}`),
  getAllPostsAdmin: () => request('/posts/admin/all', { auth: true }),
  getPostAdmin: (id) => request(`/posts/admin/${id}`, { auth: true }),
  createPost: (p) => request('/posts', { method: 'POST', body: p, auth: true }),
  updatePost: (id, p) => request(`/posts/${id}`, { method: 'PUT', body: p, auth: true }),
  deletePost: (id) => request(`/posts/${id}`, { method: 'DELETE', auth: true }),

  // uploads + auth
  uploadImage,
  login: (c) => request('/auth/login', { method: 'POST', body: c }),
};
