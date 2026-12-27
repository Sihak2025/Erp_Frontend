
import { api } from './api';

export const getAllUser = async () => {
  const response = await api.get('/user');
  return response.data;
};

export const createUser = async(formData) => {
  const response = await api.post('/user', formData);
  return response.data;
}

export const getUserById = async (id) => {
  const response = await api.get(`/user/${id}`);
  return response.data;
};

export const updateUser = async (id, formData) => {
  const response = await api.put(`/user/${id}`, formData);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/user/${id}`);
  return response.data;
};
