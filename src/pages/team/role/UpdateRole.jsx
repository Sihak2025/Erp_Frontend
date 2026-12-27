import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Sidebar from '../../../layout/Sidebar'
import { getRoleById, updateRole } from '../../../services/role'
import { getAllPermission } from '../../../services/permission'

const UpdateRole = () => {
    const { id } = useParams()                           // យក id ពី URL
    const [name, setName] = useState('')
    const [permissions, setPermissions] = useState([])   // សិទ្ធិទាំងអស់
    const [selected, setSelected] = useState([])         // សិទ្ធិដែលបានធីក
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const fetchData = async () => {
        try {
            // ហៅទាំងពីរព្រមគ្នា
            const [roleData, permissionData] = await Promise.all([
                getRoleById(id),
                getAllPermission(),
            ])

            setName(roleData.role.name)
            setSelected(roleData.role.permissions.map((p) => p.name))
            setPermissions(permissionData.permissions)
        } catch (err) {
            console.log(err.response?.status, err)
            alert(err.response?.data?.message ?? 'ទាញទិន្នន័យមិនបាន')
        } finally {
            setLoading(false)   // ឈប់ loading ទោះជោគជ័យ ឬ error
        }
    }

    useEffect(() => {
        fetchData()
    }, [id])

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
            await updateRole(id, { name, permissions: selected })
            navigate('/rolelist')
        } catch (err) {
            alert(err.response?.data?.message ?? 'មានបញ្ហា')
        }
    }

    return (
        <div className='flex min-h-screen bg-gray-100'>
            <Sidebar />
            <main className='w-full p-10'>
                <h1 className='text-3xl text-gray-800'>Update Role</h1>

                {loading ? <p className='mt-6'>Loading...</p> : (
                    <form onSubmit={handleSubmit} className='mt-6 max-w-xl bg-white p-6 rounded-2xl shadow-sm'>
                        <label className='block text-sm font-semibold text-gray-700'>Role Name</label>
                        <input type='text' value={name} onChange={(e) => setName(e.target.value)}
                            required minLength={3}
                            className='mt-2 w-full border border-gray-300 rounded-xl px-3 py-2' />

                        <p className='mt-5 text-sm font-semibold text-gray-700'>Permissions</p>
                        <div className='mt-2 grid grid-cols-2 gap-2'>
                            {permissions.map((p) => (
                                <label key={p.id} className='flex items-center gap-2 text-sm'>
                                    <input type='checkbox' value={p.name} checked={selected.includes(p.name)} onChange={handleCheck} />
                                    {p.name}
                                </label>
                            ))}
                        </div>
                        <button type='submit' className='mt-6 px-5 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700'>
                            Update Role
                        </button>
                    </form>
                )}
            </main>
        </div>
    )
}

export default UpdateRole