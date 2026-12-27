import React from 'react'
import { useState } from 'react'
import { createPermission } from '../../../services/permission'
import { useNavigate } from 'react-router'
const CreatePermission = () => {
    const [formData, setFormData] = useState({ name: '' })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const data = await createPermission(formData)
            alert(data.message)
            setFormData({ name: '' })
            navigate('/permissionlist')
        } catch (err) {
            alert(err.response?.data?.message ?? 'មានបញ្ហា')
        }
    }
    return (
        <div className='p-5'>
            <h1 className='text-3xl text-center'>Create Permission</h1>
            <form onSubmit={handleSubmit} className='w-1/2 m-auto mt-3'>
                <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Permission name'
                    className='w-full border border-gray-400 p-2'
                />
                <button type='submit' className='mt-3 bg-blue-600 text-white px-4 py-2'>
                    Save
                </button>
            </form>
        </div>
    )
}

export default CreatePermission
