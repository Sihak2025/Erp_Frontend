
import React from 'react'
import { MdDelete } from 'react-icons/md'

const AlertBannerDelete = ({ onCancel, onConfirm }) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white w-96 rounded-xl shadow-2xl overflow-hidden">
                <div className="bg-red-500 text-white font-bold px-4 py-3">
                    Danger
                </div>
                <div className="px-5 py-5 text-gray-700">

                    <div className="flex items-center gap-3 mb-4">
                        <MdDelete className="text-red-500 text-3xl" />
                        <p>Are you sure you want to delete?</p>
                    </div>
                    <div className="flex justify-end gap-3 mt-5">
                        <button
                            onClick={onCancel}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AlertBannerDelete
