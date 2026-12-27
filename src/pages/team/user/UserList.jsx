import React from 'react'
import { getAllUser, deleteUser } from '../../../services/user';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import Sidebar from '../../../layout/Sidebar';
import { IoIosSearch } from "react-icons/io";
import AlertBannerDelete from '../../../components/common/AlertBannerDelete';
import YouCan from '../../../hook/YouCan';

const UserList = () => {
    const [users, setUser] = useState([]);
    const [show, setShow] = useState(false);
    const [search, setSearch] = useState('')
    const [selectedId, setSelectedId] = useState(null);
    const can = YouCan();
    const showAction = can('edit user') || can('delete user');

    const fetchUser = async () => {
        try {
            const data = await getAllUser();
            setUser(data.users || []);
        } catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        fetchUser();
    }, []);
    const filterSearch = users.filter((u) => {
        return (
            u.id.toString().includes(search.toLocaleLowerCase()) ||
            u.name.toLowerCase().includes(search.toLowerCase())
        )
    })

    const removeUser = async () => {
        try {
            setShow(false);
            await deleteUser(selectedId);
            setUser(users.filter((u) => u.id !== selectedId));
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <div className='flex min-h-screen bg-gray-100'>
            <Sidebar />
            <main className='w-full p-10'>
                <div className='w-full mt-5 flex justify-between items-center'>
                    <div>
                        <h1 className='text-4xl text-gray-800 font-serif'>
                            Role and Permission
                        </h1>
                        <p className='text-gray-500 mt-2'>
                            Define what People can do in system
                        </p>
                    </div>
                    <div>
                        <Link to='/createuser'>
                            <button className='px-5 py-3 rounded-xl text-sm font-bold bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:scale-105 duration-300 cursor-pointer'>
                                Create User
                            </button>
                        </Link>
                    </div>
                </div>
                <div className='w-full min-h-40 bg-white border border-gray-200 mt-8 rounded-2xl shadow-sm'>
                    <div className="w-full h-16 flex items-center justify-end px-6 border-b-2 border-gray-300">
                        <div className='w-100 h-auto mr-120 flex items-start gap-4'>
                            <h1 className='text-2xl font-body font-semibold'>People Position</h1>
                        </div>
                        <div className="flex items-center gap-2 w-64 px-3 py-2 border border-1 border-gray-300 rounded-xl bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition">
                            <IoIosSearch className="text-gray-400 text-xl" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full outline-none border-none bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:border-0 focus:shadow-none"
                                type="search"
                                placeholder="Search ID, name..."
                            />
                        </div>
                    </div>
                    <div className='w-full h-auto p-5'>
                        <table className='w-full border-collapse text-left'>
                            <thead>
                                <tr className='bg-gray-50 border-b border-gray-200 text-gray-500 text-sm uppercase'>
                                    <th className='px-5 py-4 font-semibold'>ID</th>
                                    <th className='px-5 py-4 font-semibold'>Name</th>
                                    <th className='px-5 py-4 font-semibold text-center'>Email</th>
                                    <th className='px-5 py-4 font-semibold text-center'>Role</th>
                                    {showAction && (<th className='px-5 py-4 font-semibold text-center'>Action</th>)}
                                </tr>
                            </thead>
                            <tbody className='text-sm text-gray-700'>
                                {filterSearch.map((u) =>
                                    <tr key={u.id} className='border-b border-gray-100 hover:bg-blue-50/50 transition'>
                                        <td className='px-5 py-5 font-medium'>{u.id}</td>
                                        <td className='px-5 py-5'>
                                            <span className='font-semibold text-gray-800'>{u.name}</span>
                                        </td>
                                        <td className='px-5 py-5 text-center'>
                                            <span className='px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium'>
                                                {u.email}
                                            </span>
                                        </td>
                                        <td className='px-5 py-5 text-center'>
                                            {u.roles?.map((role) => (
                                                <span key={role.id} className='px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium'>
                                                    {role.name}
                                                </span>
                                            ))}
                                        </td>
                                        <td className='px-5 py-5'>
                                            <div className='flex justify-center items-center gap-3'>
                                                {can('edit user') && (
                                                    <Link to={`/updateuser/${u.id}`}>
                                                        <button className='text-blue-600 hover:text-blue-800 font-medium cursor-pointer'>
                                                            Edit
                                                        </button>
                                                    </Link>
                                                )}
                                                {can('delete user') && (<button
                                                    onClick={() => {
                                                        setSelectedId(u.id);
                                                        setShow(true);
                                                    }}
                                                    className='text-red-500 hover:text-red-700 font-medium cursor-pointer'>
                                                    Delete
                                                </button>)}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
            {show && <AlertBannerDelete onCancel={() => setShow(false)} onConfirm={removeUser} />}
        </div>
    )
}

export default UserList
