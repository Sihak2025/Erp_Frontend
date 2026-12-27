import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { FiSave, FiUser, FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import Sidebar from '../../../layout/Sidebar'
import { updatecustomer, getCustomerById } from '../../../services/customer'

const fields = [
    { name: 'name', label: 'Customer Name', type: 'text', icon: FiUser, placeholder: 'Enter customer name', required: true },
    { name: 'phone', label: 'Phone', type: 'tel', icon: FiPhone, placeholder: 'Enter phone number' },
    { name: 'email', label: 'Email', type: 'email', icon: FiMail, placeholder: 'Enter email' },
    { name: 'address', label: 'Address', type: 'text', icon: FiMapPin, placeholder: 'Enter address' },
]

const UpdateCustomer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        address_kh: ''
    });

    useEffect(() => {
        const fetchById = async () => {
            try {
                const data = await getCustomerById(id);
                const customer = data.customer || data;
                setFormData({
                    name: customer.name || '',
                    phone: customer.phone || '',
                    email: customer.email || '',
                    address: customer.address || '',
                    address_kh: customer.address_kh || ''
                });
            } catch (err) {
                console.log(err);
            }
        };
        fetchById();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const editCustomer = async (e) => {
        e.preventDefault();
        try {
            await updatecustomer(id, formData);
            navigate('/customerlist');
        } catch (err) {
            console.log('Error response:', err.response?.data);
            console.log('Form data:', formData);
        }
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="w-full bg-gray-100 p-4">
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 px-6 py-5">
                        <h2 className="font-semibold text-gray-800">Customer Information</h2>
                        <p className="mt-1 text-sm text-gray-500">Update the customer details below.</p>
                    </div>
                    <form onSubmit={editCustomer}>
                        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-gray-700">Customer ID</label>
                                <input
                                    type="text"
                                    value={id}
                                    disabled
                                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none"
                                />
                            </div>

                            {fields.map(({ name, label, type, icon: Icon, placeholder, required }) => (
                                <div key={name}>
                                    <label htmlFor={name} className="mb-2 block text-sm font-semibold text-gray-700">
                                        {label}
                                        {required && <span className="ml-1 text-red-500">*</span>}
                                    </label>
                                    <div className="relative">
                                        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            id={name}
                                            type={type}
                                            name={name}
                                            value={formData[name]}
                                            onChange={handleChange}
                                            placeholder={placeholder}
                                            required={required}
                                            className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>
                                </div>
                            ))}

                            <div className="md:col-span-2">
                                <label htmlFor="address_kh" className="mb-2 block text-sm font-semibold text-gray-700">
                                    Address Khmer
                                </label>
                                <textarea
                                    id="address_kh"
                                    name="address_kh"
                                    rows="3"
                                    value={formData.address_kh}
                                    onChange={handleChange}
                                    placeholder="អាសយដ្ឋាន"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 bg-gray-50 px-6 py-5 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => navigate('/customerlist')}
                                className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                            >
                                <FiSave size={17} />
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default UpdateCustomer