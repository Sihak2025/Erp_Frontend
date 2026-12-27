import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { FiUsers, FiPlus, FiSearch, FiEdit } from 'react-icons/fi';
import { MdDelete } from 'react-icons/md';
import { getAllCustomer, deleteCustomer } from '../../../services/customer';
import AlertBannerDelete from '../../../components/common/AlertBannerDelete';
import Sidebar from '../../../layout/Sidebar';
import YouCan from '../../../hook/YouCan';

const thStyle = 'px-6 py-5 font-bold uppercase tracking-wider text-xs';
const tdStyle = 'px-6 py-5 text-slate-500 text-sm';
const pageButtonStyle = 'border border-slate-200 rounded-xl bg-white text-slate-600 px-6 py-2.5 font-semibold hover:bg-blue-600 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed';
const perPage = 10;

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedId, setSelectedId] = useState(null);
    const [show, setShow] = useState(false);
    const [page, setPage] = useState(0);
    const can = YouCan();
    const showAction = can('edit customer') || can('delete customer');

    const fetchCustomers = async () => {
        try {
            const data = await getAllCustomer();
            setCustomers(data.customers ?? []);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const filtered = customers.filter((c) =>
        c.id.toString().includes(search) ||
        c.name.toLowerCase().includes(search.toLowerCase())
    );
    const totalPages = Math.ceil(filtered.length / perPage);
    const currentItems = filtered.slice(page * perPage, (page + 1) * perPage);

    const removeCustomer = async () => {
        try {
            setShow(false);
            await deleteCustomer(selectedId);
            setCustomers(customers.filter((c) => c.id !== selectedId));
            setPage(0);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-100">
            <Sidebar />
            <main className="flex-1 min-w-0 p-6 lg:p-8">
                <div className="w-full max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8 bg-white p-6 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="bg-blue-600 p-4 rounded-xl">
                                <FiUsers className="text-white text-2xl" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-800">Customer Management</h1>
                                <p className="text-sm text-slate-500 mt-1">Manage your customers</p>
                            </div>
                        </div>
                        <Link to="/createcustomer" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl">
                            <FiPlus size={20} />
                            Create Customer
                        </Link>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-800">Customer List</h2>
                            <div className="relative">
                                <FiSearch className="absolute left-3 top-3.5 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setPage(0);
                                    }}
                                    placeholder="Search customer..."
                                    className="border border-slate-200 bg-slate-50 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="max-h-[400px] overflow-auto">
                            <table className="w-full text-left">
                                <thead className="sticky top-0 bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className={thStyle}>ID</th>
                                        <th className={thStyle}>Name</th>
                                        <th className={thStyle}>Phone</th>
                                        <th className={thStyle}>Address</th>
                                        <th className={thStyle}>Address Khmer</th>
                                        {showAction && (<th className={`${thStyle} text-center`}>Actions</th>)}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {currentItems.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-10 text-center text-slate-500">No customers found</td>
                                        </tr>
                                    )}
                                    {currentItems.map((c) => (
                                        <tr key={c.id} className="hover:bg-blue-50">
                                            <td className={tdStyle}>#{c.id}</td>
                                            <td className="px-6 py-5 font-semibold text-slate-800">{c.name}</td>
                                            <td className={tdStyle}>{c.phone}</td>
                                            <td className={tdStyle}>{c.address}</td>
                                            <td className={tdStyle}>{c.address_kh}</td>
                                            <td className="px-6 py-5">
                                                <div className="flex justify-center gap-3">
                                                    {can('edit customer') && <Link to={`/updatecustomer/${c.id}`} title="Edit" className="p-2.5 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-600 hover:text-white">
                                                        <FiEdit size={18} />
                                                    </Link>}
                                                    {can('delete customer') && <button
                                                        title="Delete"
                                                        onClick={() => {
                                                            setSelectedId(c.id);
                                                            setShow(true);
                                                        }}
                                                        className="p-2.5 text-red-600 bg-red-50 rounded-xl hover:bg-red-600 hover:text-white"
                                                    >
                                                        <MdDelete size={20} />
                                                    </button>}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex items-center justify-between gap-5 px-6 py-5 border-t border-slate-100">
                            <button onClick={() => setPage(page - 1)} disabled={page === 0} className={pageButtonStyle}>Back</button>
                            <span className="font-bold text-blue-700">Page {page + 1}/{totalPages || 1}</span>
                            <button onClick={() => setPage(page + 1)} disabled={page >= totalPages - 1} className={pageButtonStyle}>Next</button>
                        </div>
                    </div>
                </div>
            </main>
            {show && <AlertBannerDelete onCancel={() => setShow(false)} onConfirm={removeCustomer} />}
        </div>
    );
};

export default CustomerList;