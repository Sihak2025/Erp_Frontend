import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { FiEdit, FiShield, FiPlus, FiSearch } from 'react-icons/fi';
import { MdDelete } from 'react-icons/md';
import { getAllPermission, deletePermission } from '../../../services/permission';
import AlertBannerDelete from '../../../components/common/AlertBannerDelete';
import Sidebar from '../../../layout/Sidebar';

const itemsPerPage = 5;
const thStyle = 'px-6 py-5 font-bold uppercase tracking-wider text-xs';
const pageButtonStyle =
    'border border-slate-200 rounded-xl bg-white text-slate-600 px-6 py-2.5 font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200';

const PermissionList = () => {
    const [permissions, setPermissions] = useState([]);
    const [show, setShow] = useState(false);
    const [selectId, setSelectId] = useState(null);
    const [page, setPage] = useState(0);
    const [search, setSearch] = useState('');

    const filtered = permissions.filter((p) =>
        p.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const currentItems = filtered.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

    if (page > 0 && page >= totalPages) {
        setPage(page - 1);
    }

    const fetchPermissions = async () => {
        try {
            const data = await getAllPermission();
            setPermissions(data.permissions || []);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchPermissions();
    }, []);

    const destroyPermission = async () => {
        const id = selectId;
        setPermissions((prev) => prev.filter((p) => p.id !== id));
        setShow(false);
        setSelectId(null);

        try {
            await deletePermission(id);
        } catch (err) {
            console.log(err);
            alert('Failed to delete permission');
            fetchPermissions();
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-100">
            <Sidebar />
            <main className="flex-1 min-w-0 p-6 lg:p-8">
                <div className="w-full max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-xl shadow-md">
                                <FiShield className="text-white text-2xl" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-800">Permission Management</h1>
                                <p className="text-sm text-slate-500 mt-1">Manage and control system permissions</p>
                            </div>
                        </div>
                        <Link
                            to="/createpermission"
                            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1"
                        >
                            <FiPlus size={20} />
                            Create Permission
                        </Link>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
                            <div>
                                <h2 className="text-lg font-bold text-slate-800">Permission List</h2>
                                <p className="text-sm text-slate-500 mt-1">Manage all system permissions</p>
                            </div>
                            <div className="relative">
                                <FiSearch className="absolute left-3 top-3.5 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setPage(0);
                                    }}
                                    placeholder="Search permission..."
                                    className="border border-slate-200 bg-slate-50 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200"
                                />
                            </div>
                        </div>
                        <div className="max-h-[400px] overflow-auto scrollbar-thin scrollbar-thumb-sky-700 scrollbar-track-sky-100">
                            <table className="w-full text-left">
                                <thead className="sticky top-0 bg-slate-50 text-slate-500 text-sm">
                                    <tr>
                                        <th className={thStyle}>ID</th>
                                        <th className={thStyle}>Permission Name</th>
                                        <th className={thStyle}>Created At</th>
                                        <th className={`${thStyle} text-center`}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {currentItems.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-10 text-center text-slate-500">
                                                No permissions found
                                            </td>
                                        </tr>
                                    )}
                                    {currentItems.map((p) => (
                                        <tr key={p.id} className="hover:bg-blue-50/70 transition-colors duration-200">
                                            <td className="px-6 py-5 text-slate-500 font-medium">#{p.id}</td>
                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
                                                    <FiShield size={15} />
                                                    {p.name}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-slate-500 text-sm">
                                                {p.created_at?.slice(0, 10) || '-'}
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex justify-center items-center gap-3">
                                                    <Link
                                                        to={`/updatepermission/${p.id}`}
                                                        title="Edit"
                                                        className="p-2.5 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-xl transition-all duration-200"
                                                    >
                                                        <FiEdit size={18} />
                                                    </Link>
                                                    <button
                                                        title="Delete"
                                                        onClick={() => {
                                                            setSelectId(p.id);
                                                            setShow(true);
                                                        }}
                                                        className="p-2.5 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-xl transition-all duration-200"
                                                    >
                                                        <MdDelete size={20} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-5 px-6 py-5 border-t border-slate-100">
                            <button onClick={() => setPage(page - 1)} disabled={page === 0} className={pageButtonStyle}>
                                Back
                            </button>
                            <div className="px-5 py-2.5 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 font-bold">
                                Page {page + 1}/{totalPages || 1}
                            </div>
                            <button onClick={() => setPage(page + 1)} disabled={page >= totalPages - 1} className={pageButtonStyle}>
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            {show && <AlertBannerDelete onCancel={() => setShow(false)} onConfirm={destroyPermission} />}
        </div>
    );
};

export default PermissionList;