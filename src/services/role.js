import { api } from "./api";

export const getAllRole = async() => {
    const response = await api.get('/role');
    return response.data;
}

export const getRoleById = async(id) => {
    const response = await api.get(`/role/${id}`);
    return response.data;
}

export const createRole = async(formData) => {
    const response = await api.post('/role', formData);
    return response.data;
}

export const updateRole = async(id, formData) => {
    const response = await api.put(`/role/${id}`, formData);
    return response.data;
}

export const deleteRole = async(id) => {
    const response = await api.delete(`/role/${id}`);
    return response.data;
}