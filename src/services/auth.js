/** @format */

import { api } from './api';

export const getUser = async () => {
  const response = await api.get('/me');
  return response.data;
};

export const register = async (formData) => {
  const response = await api.post('/register', formData);
  return response.data;
};

export const login = async (formData) => {
  const response = await api.post('/login', formData);
  localStorage.setItem('token', response.data.token);
  return response.data;
};

export const logout = async () => {
  await api.post('/logout');
  localStorage.removeItem('token');
};
