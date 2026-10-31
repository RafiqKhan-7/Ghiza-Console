import React, { useState, useEffect } from 'react'
import "../App.css"
function Restaurants() {
    const [customerOrders, setCustomOrders] = useState([]);

    useEffect(() => {
        fetch("/src/data/data.json")
            .then((response) => response.json())
            .then((data) => setCustomOrders(data.customerOrders))
            .catch((error) => console.error(error));
    }, []);
    const statusStyles = {
        request: "bg-(--brand-soft) text-(--dark)",
        approve: "bg-(--brand) text-(--white)",
        Live: "bg-(--ok-bg) text-(--ok)",
        Suspended: "bg-(--danger-bg) text-(--danger)",
        Pending: "bg-(--new-bg) text-(--new-color)"
    };

    return (
        <div>
            <div className="hidden md:block my-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className=" w-full border-collapse text-left">
                    <thead className="bg-slate-50">
                        <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            <th className="font-inter px-5 py-3.5">RESTAURANT</th>
                            <th className="font-inter px-5 py-3.5">OWNER</th>
                            <th className="font-inter px-5 py-3.5">ORDERS</th>
                            <th className="font-inter px-5 py-3.5">STATUS</th>
                            <th className="font-inter px-5 py-3.5">ACTION</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-(--border-color)">
                        {customerOrders.map((order) => (
                            <tr key={order.id} className="transition-colors hover:bg-(--bg)">
                                <td className="px-5 py-5">
                                    <div className='flex gap-2 items-center'>
                                        <div className='w-9 h-9 rounded-lg bg-(--brand) inline-flex items-center justify-center font-bold text-(--white)'></div>
                                        <div className='font-inter'>
                                            <h3 className='font-semibold'>{order.hotal}</h3>
                                            <p className='text-sm'>{order.address}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-5 font-inter text-(--muted)">
                                    <span className={` inline-flex rounded-full text-sm font-semibold`}>{order.owner}</span>
                                </td>
                                <td className="font-inter px-5 py-5 text-sm font-semibold text-(--muted)">{order.orders}</td>
                                <td className={`font-inter px-5 py-5 text-sm font-semibold`}><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>{order.status}</span>
                                </td>
                                <td className={`flex gap-2 px-5 py-5 cursor-pointer`} >
                                    <span className={`text-xs font-inter p-2 rounded-full ${statusStyles.request}`}>{order.request}</span>
                                    <span className={`text-xs font-inter p-2 rounded-full ${statusStyles.approve}`} >{order.approve}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* MOBILE */}
            <div className="block    md:hidden my-5 overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm">
                <table className=' w-full border-collapse text-left'>
                    <tbody className="divide-y divide-(--border-color)">
                        {customerOrders.map((order) => (
                            <tr key={order.id} className="transition-colors hover:bg-(--bg) grid grid-cols-2 items-center justify-center">
                                <td className="px-5 py-5">
                                    <div className='flex gap-2 items-center'>
                                        <div className='w-9 h-9 rounded-lg bg-(--brand) inline-flex items-center justify-center font-bold text-(--white)'></div>
                                        <div className='font-inter'>
                                            <h3 className='font-semibold'>{order.hotal}</h3>
                                            <p className='text-sm'>{order.address} • <span>{order.owner}</span></p>

                                        </div>
                                    </div>
                                </td>
                                <td className={`font-inter px-5 py-5 text-sm font-semibold`}><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>{order.status}</span>
                                </td>
                                <div className={`w-full flex gap-2 px-5 py-5 cursor-pointer`} >
                                    <button className={`text-sm font-inter p-2 rounded-full border border-(--border-color)`}>{order.request}</button>
                                    <button className={`text-sm font-inter p-2 rounded-full ${statusStyles.approve}`} >{order.approve}</button>
                                </div>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Restaurants