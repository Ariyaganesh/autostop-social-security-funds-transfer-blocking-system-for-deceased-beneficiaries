import api from './axiosConfig';

// AUTH
export const login = (username, password) =>
  api.post('/auth/login', { username, password });

export const getMe = () => api.get('/auth/me');

// APPLICATIONS
export const getApplications = () =>
  api.get('/applications');

export const getPendingApplications = () =>
  api.get('/applications/pending');

export const getApplicationById = (id) =>
  api.get(`/applications/${id}`);

export const createApplication = (data) =>
  api.post('/applications', data);

export const takeAction = (id, action, note) =>
  api.post(`/applications/${id}/action`, { action, note });

export const getDashboardStats = () =>
  api.get('/applications/stats');