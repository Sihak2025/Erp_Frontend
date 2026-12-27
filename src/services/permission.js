import { api } from "./api";

export const getAllPermission = async() => {
    const response = await api.get('/permission');
    return response.data;
}

export const getByIdPermission = async(id) => {
    const response = await api.get(`/permission/${id}`);
    return response.data;
}

export const createPermission = async(formData) => {
    const response = await api.post('/permission', formData)
    return response.data;
}

export const updatePermission = async(id, formData) => {
    const response = await api.put(`/permission/${id}`, formData);
    return response.data;
}

export const deletePermission = async(id) => {
    const response = await api.delete(`/permission/${id}`);
    return response.data;
}