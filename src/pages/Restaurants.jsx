import React from 'react'
import "../App.css"
function Restaurants() {
        const customerOrders = [
        {
            id: "#SF-2928",
            hotal: "Kunuz Kabab",
            owner: "Sara Ahmadi",
            address: "Kunar, Asadabad",
            orders: "297",
            status: "Live",
        },
        {
            id: "#SF-1034",
            hotal: "Jalalabad Sweets",
            owner: "Ali Khan",
            address: "Jalalabad",
            orders: "540",
            status: "Suspended",
        },
        {
            id: "#SF-4930",
            hotal: "Nangarhar Place",
            owner: "Javeed Ahmad",
            address: "Kabul Karte Se",
            orders: "--",
            status: "Pending",
            approve:"Approve",
            request:"Request docs",
        },
         {
            id: "#SF-9120",
            hotal: "Ghiz Kabab House",
            owner: "Wahid Sadat",
            address: "kabul Shar-e-Naw",
            orders: "120",
            status: "Live",
        },
    ];

    const statusStyles = {
        request: "bg-(--brand-soft) text-(--dark)",
        approve: "bg-(--brand) text-(--white)",
        Live: "bg-(--ok-bg) text-(--ok)",
        Suspended: "bg-(--danger-bg) text-(--danger)",
        Pending: "bg-(--new-bg) text-(--new-color)"
    };

    return (
        <div>
            <div className=" my-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full border-collapse text-left">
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
                                    <span className={`font-inter p-2 rounded-full ${statusStyles.request}`}>{order.request}</span>
                                    <span className={`font-inter p-2 rounded-full ${statusStyles.approve}`} >{order.approve}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Restaurants