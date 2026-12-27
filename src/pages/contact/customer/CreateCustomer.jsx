import React, { useState } from 'react'
import Sidebar from '../../../layout/Sidebar'
import { createCustomer } from '../../../services/customer'
import { useNavigate } from 'react-router'

const CreateCustomer = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        address_kh: ''
    })
    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createCustomer(formData);
            setFormData({ name: '', phone: '', email: '', address: '', address_kh: '' });
            navigate('/customerlist')
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div className='min-h-screen flex'>
            <Sidebar />
            <main className='min-h-screen w-full bg-gray-100 p-4'>
                <div className='w-full bg-white rounded-[15px] py-6 px-10 shadow'>
                    <h1 className='text-2xl font-body font-semibold text-center'>Create Customer</h1>

                    <form className='mt-6' onSubmit={handleSubmit} method='POST'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                            <div>
                                <label>Name</label>
                                <input onChange={handleChange} value={formData.name} className='w-full h-10 border border-gray-300 rounded-[10px] mt-1 px-3' type='text' name='name' placeholder='Enter name' />
                            </div>
                            <div>
                                <label>Phone</label>
                                <input onChange={handleChange} value={formData.phone} className='w-full h-10 border border-gray-300 rounded-[10px] mt-1 px-3' type='text' name='phone' placeholder='Enter phone' />
                            </div>
                            <div>
                                <label>Email</label>
                                <input onChange={handleChange} value={formData.email} className='w-full h-10 border border-gray-300 rounded-[10px] mt-1 px-3' type='email' name='email' placeholder='Enter email' />
                            </div>
                            <div>
                                <label>Address</label>
                                <input onChange={handleChange} value={formData.address} className='w-full h-10 border border-gray-300 rounded-[10px] mt-1 px-3' type='text' name='address' placeholder='Enter address' />
                            </div>
                            <div className='md:col-span-2'>
                                <label>Address Khmer</label>
                                <textarea onChange={handleChange} value={formData.address_kh} className='w-full border border-gray-300 rounded-[10px] mt-1 p-3' rows='3' name='address_kh' placeholder='អាសយដ្ឋាន'></textarea>
                            </div>
                        </div>
                        <div className='flex justify-end gap-3 mt-6'>
                            <button className='px-5 py-2 rounded-[10px] bg-gray-200 hover:bg-gray-300'>Clear</button>
                            <button type='submit' className='px-5 py-2 rounded-[10px] bg-blue-600 text-white hover:bg-blue-700'>Save</button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default CreateCustomer