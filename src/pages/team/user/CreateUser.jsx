import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import Sidebar from '../../../layout/Sidebar'
import { createUser } from '../../../services/user.js'
import { getAllRole } from '../../../services/role.js'

const inputs = [
    { name: 'name', label: 'Name', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'password', label: 'Password', type: 'password' },
]

const CreateUser = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: ''
    })
    const [roles, setRoles] = useState([])         // role ទាំងអស់
    const [selected, setSelected] = useState([])   // role ដែលបានធីក
    const navigate = useNavigate()

    useEffect(() => {
        getAllRole()
            .then((data) => setRoles(data.roles))
            .catch((err) => console.log(err))
    }, [])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleCheck = (e) => {
        const { value, checked } = e.target
        if (checked) {
            setSelected([...selected, value])
        } else {
            setSelected(selected.filter((item) => item !== value))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await createUser({ ...formData, roles: selected })
            navigate('/userlist')
        } catch (err) {
            alert(err.response?.data?.message ?? 'មានបញ្ហា')
        }
    }

    return (
        <div className='flex min-h-screen bg-gray-100'>
            <Sidebar />
            <main className='w-full p-10'>
                <h1 className='text-3xl text-gray-800'>Create User</h1>
                <form onSubmit={handleSubmit} className='mt-6 max-w-xl bg-white p-6 rounded-2xl shadow-sm space-y-4'>
                    {inputs.map((input) => (
                        <div key={input.name}>
                            <label className='block text-sm font-semibold text-gray-700'>{input.label}</label>
                            <input
                                type={input.type}
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleChange}
                                required
                                autoComplete={input.type === 'password' ? 'new-password' : 'off'}
                                className='mt-2 w-full border border-gray-300 rounded-xl px-3 py-2'
                            />
                        </div>
                    ))}
                    <div>
                        <p className='text-sm font-semibold text-gray-700'>Roles</p>
                        <div className='mt-2 flex flex-wrap gap-4'>
                            {roles.map((role) => (
                                <label key={role.id} className='flex items-center gap-2 text-sm'>
                                    <input type='checkbox' value={role.name} checked={selected.includes(role.name)} onChange={handleCheck} />
                                    {role.name}
                                </label>
                            ))}
                        </div>
                    </div>
                    <button type='submit' className='px-5 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700'>
                        Save User
                    </button>
                </form>
            </main>
        </div>
    )
}

export default CreateUser