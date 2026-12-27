import React from 'react'
import { useState, useEffect } from 'react'
import { getByIdPermission, updatePermission } from '../../../services/permission'
import { useParams, useNavigate } from 'react-router'
import {
    FiSave,
    FiKey
} from 'react-icons/fi'

const UpdatePermission = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        name: ''
    });
    const navigate = useNavigate();
    const fetchById = async () => {
        try {
            const data = await getByIdPermission(id);
            setFormData({
                name: data.permission?.name || data.name || '',
            });
        } catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        fetchById();
    }, [id]);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value, })
    }
    const editPermission = async (e) => {
        e.preventDefault();
        try {
            await updatePermission(id, formData);
            navigate('/permissionlist')
        } catch (err) {
            console.log('Error response:', err.response?.data);
            console.log('Form data:', formData);
        }
    }
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-5">
                <h2 className="font-semibold text-gray-800">
                    Permission Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Update the permission details below.
                </p>
            </div>
            <form onSubmit={editPermission}>
                <div className="space-y-5 p-6">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Permission ID
                        </label>
                        <input
                            type="text"
                            value={id}
                            disabled
                            className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Permission Name
                            <span className="ml-1 text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <FiKey className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter permission name"
                                required
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />
                        </div>
                        <p className="mt-2 text-xs text-gray-400">
                            Enter a unique permission name.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 bg-gray-50 px-6 py-5 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => navigate('/permissionlist')}
                        className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <FiSave size={17} />
                    </button>
                </div>
            </form>
        </div>
    )
}

export default UpdatePermission
