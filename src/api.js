import {
  isDemoMode,
  matchDemoCredentials,
  startDemoSession,
  clearDemoSession,
  demoApi,
} from './demoData';

const BASE = import.meta.env.VITE_API_URL || '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  const res = await fetch(`${BASE}${endpoint}`, config);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export function login(email, password) {
  const demoUser = matchDemoCredentials(email, password);
  if (demoUser) {
    startDemoSession(demoUser);
    return Promise.resolve({ token: 'demo-token', user: demoUser });
  }
  clearDemoSession();
  return request('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

export function register(body) {
  clearDemoSession();
  return request('/auth/register', {
    method: 'POST',
    body,
  });
}

export function getMe() {
  if (isDemoMode()) return demoApi.getMe();
  return request('/auth/me');
}
export function getCollegeAdmin(collegeId) {
  if (isDemoMode()) return demoApi.getCollegeAdmin(collegeId);
  return request(`/colleges/${collegeId}/admin`);
}
export function updateProfile(data) {
  if (isDemoMode()) return demoApi.updateProfile(data);
  return request('/auth/me', {
    method: 'PUT',
    body: data,
  });
}

export function getDashboard() {
  if (isDemoMode()) return demoApi.getDashboard();
  return request('/dashboard');
}

export function getNotices(params = {}) {
  if (isDemoMode()) return demoApi.getNotices(params);
  const q = new URLSearchParams(params).toString();
  return request(`/notices${q ? `?${q}` : ''}`);
}

export function getEvents(params = {}) {
  if (isDemoMode()) return demoApi.getEvents(params);
  const q = new URLSearchParams(params).toString();
  return request(`/events${q ? `?${q}` : ''}`);
}

export function getComplaints(params = {}) {
  if (isDemoMode()) return demoApi.getComplaints(params);
  const q = new URLSearchParams(params).toString();
  return request(`/complaints${q ? `?${q}` : ''}`);
}

export function createComplaint(body) {
  if (isDemoMode()) return demoApi.createComplaint(body);
  return request('/complaints', {
    method: 'POST',
    body,
  });
}

export function getLostFound(params = {}) {
  if (isDemoMode()) return demoApi.getLostFound(params);
  const q = new URLSearchParams(params).toString();
  return request(`/lostfound${q ? `?${q}` : ''}`);
}

export function reportLostFound(body) {
  if (isDemoMode()) return demoApi.reportLostFound(body);
  return request('/lostfound', {
    method: 'POST',
    body,
  });
}
export function deleteLostFound(id) {
  if (isDemoMode()) return demoApi.deleteLostFound(id);
  return request(`/lostfound/${id}`, { method: 'DELETE' });
}

export function createNotice(body) {
  if (isDemoMode()) return demoApi.createNotice(body);
  return request('/notices', { method: 'POST', body });
}
export function updateNotice(id, body) {
  if (isDemoMode()) return demoApi.updateNotice(id, body);
  return request(`/notices/${id}`, { method: 'PUT', body });
}
export function deleteNotice(id) {
  if (isDemoMode()) return demoApi.deleteNotice(id);
  return request(`/notices/${id}`, { method: 'DELETE' });
}
export function createEvent(body) {
  if (isDemoMode()) return demoApi.createEvent(body);
  return request('/events', { method: 'POST', body });
}
export function updateEvent(id, body) {
  if (isDemoMode()) return demoApi.updateEvent(id, body);
  return request(`/events/${id}`, { method: 'PUT', body });
}
export function deleteEvent(id) {
  if (isDemoMode()) return demoApi.deleteEvent(id);
  return request(`/events/${id}`, { method: 'DELETE' });
}
export function updateComplaintStatus(id, status) {
  if (isDemoMode()) return demoApi.updateComplaintStatus(id, status);
  return request(`/complaints/${id}/status`, { method: 'PUT', body: { status } });
}
export function deleteComplaint(id) {
  if (isDemoMode()) return demoApi.deleteComplaint(id);
  return request(`/complaints/${id}`, { method: 'DELETE' });
}
export function uploadGalleryImage(formData) {
  if (isDemoMode()) return demoApi.uploadGalleryImage(formData);
  const token = getToken();
  return fetch(`${BASE}/gallery`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  }).then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.message || 'Upload failed'); return d; });
}

export function getGallery(params = {}) {
  if (isDemoMode()) return demoApi.getGallery(params);
  const q = new URLSearchParams(params).toString();
  return request(`/gallery${q ? `?${q}` : ''}`);
}

export function deleteGalleryImage(id) {
  if (isDemoMode()) return demoApi.deleteGalleryImage(id);
  return request(`/gallery/${id}`, { method: 'DELETE' });
}

export function getStudyMaterials(params = {}) {
  if (isDemoMode()) return demoApi.getStudyMaterials(params);
  const q = new URLSearchParams(params).toString();
  return request(`/study${q ? `?${q}` : ''}`);
}

export function uploadStudyMaterial(formData) {
  if (isDemoMode()) return demoApi.uploadStudyMaterial(formData);
  const token = getToken();
  return fetch(`${BASE}/study`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  }).then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.message || 'Upload failed'); return d; });
}

export function deleteStudyMaterial(id) {
  if (isDemoMode()) return demoApi.deleteStudyMaterial(id);
  return request(`/study/${id}`, { method: 'DELETE' });
}

export function incrementDownload(id) {
  if (isDemoMode()) return demoApi.incrementDownload(id);
  return request(`/study/${id}/download`, { method: 'PUT' });
}

export function getColleges() {
  return request('/colleges');
}

export function registerCollege(body) {
  clearDemoSession();
  return request('/colleges/register', {
    method: 'POST',
    body,
  });
}
