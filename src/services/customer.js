import { api } from "./api";

export const getAllCustomer = async() => {
    const response = await api.get('/customer');
    return response.data;
}

export const getCustomerById = async(id) => {
    const response = await api.get(`/customer/${id}`);
    return response.data;
}

export const createCustomer = async(formData) => {
    const response = await api.post('/customer', formData);
    return response.data;
}

export const updatecustomer = async(id, formData) => {
    const response = await api.put(`/customer/${id}`, formData);
    return response.data;
}

export const deleteCustomer = async(id) => {
    const response = await api.delete(`/customer/${id}`);
    return response.data;
}