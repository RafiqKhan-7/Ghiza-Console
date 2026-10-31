import React, { useState, useEffect } from 'react'
import "../App.css";
function Users_roles() {
   
    const [usersOrders, setUsersOrders] = useState([]);
    const [usersCustomerOrders, setUsersCustomerOrders] = useState([])

     useEffect(() => {
            fetch("/src/data/data.json")
                .then((response) => response.json())
                .then((data) =>{
                    setUsersCustomerOrders(data.usersCustomerOrders)
                    setUsersOrders(data.usersOrders)
                })
                .catch((error) => console.error(error));
        }, []);


    const statusStyles = {
        admin: "bg-(--dark) text-(--white)",
        manager: "bg-amber-100 text-amber-700",
        owner: "bg-(--brand-bg) text-(--brand)",
        staff: "bg-emerald-100 text-emerald-700",
        active: "bg-(--ok-bg) text-(--ok)",
        blocked: "bg-(--danger-bg) text-(--danger)"
    };

    return (
        <>
            <div className='hidden md:grid grid-cols-1'>
                <div className='hidden md:grid grid-cols-1 md:grid-cols-[2fr_0.3fr] gap-12'>
                    <p className='font-inter text-(--muted) text-sm md:text-md'>Roles are granted per restaurant. A person can be an owner at one restaurant and a branch manager at another - the console resolves the union at sign-in</p>
                    <button className=' rounded-4xl bg-(--brand) text-(--white) text-sm font-semibold'>+ Invite person</button>
                </div>

                <div className="hidden md:block my-5 overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm">
                    <div className="flex items-center justify-between border-b border-(--border-color) px-5 py-4">
                        <h2 className="text-base font-semibold text-slate-800">Recent Orders</h2>
                    </div>
                    <div className="">
                        <table className="w-full border-collapse text-left">
                            <thead className="bg-slate-50">
                                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    <th className="font-inter px-5 py-3.5">PERSON</th>
                                    <th className="font-inter px-5 py-3.5">ROLE</th>
                                    <th className="font-inter px-5 py-3.5">SCOPE</th>
                                    <th className="font-inter px-5 py-3.5">LAST ACTIVE</th>
                                    <th className="font-inter px-5 py-3.5">MANAGE</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {usersOrders.map((order) => (
                                    <tr key={order.id} className="transition-colors hover:bg-slate-50">
                                        <td className="px-5 py-5">
                                            <div className='flex gap-2 items-center'>
                                                <div className='w-9 h-9 rounded-full bg-(--brand) inline-flex items-center justify-center font-bold text-(--white)'>{order.name.slice(0, 1).toUpperCase()}</div>
                                                <div className='font-inter'>
                                                    <h3 className='font-semibold'>{order.name}</h3>
                                                    <p className='text-sm'>{order.address}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-5 font-inter">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-sm font-semibold ${statusStyles[order.status]}`}>{order.role}</span>
                                        </td>
                                        <td className="font-inter px-5 py-5 text-sm font-semibold text-(--muted)">{order.scop}</td>
                                        <td className="font-inter px-5 py-5 text-sm font-semibold">{order.lastActive}</td>
                                        <td className={`text-(--brand) px-5 py-5 cursor-pointer`} >{order.manage}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* CUSTOMER */}
                <div className='  md:grid grid-cols-[1.2fr_1fr] gap-5 justify-start items-start py-5'>
                    <div className=" md:block overflow-hidden rounded-xl border border-(--border-color) bg-white shadow-sm ">
                        <div className="flex items-center justify-between border-b border-slate-200 px-3 py-4">
                            <h2 className="text-base font- text-(--dark) font-inter">Customers</h2>
                        </div>
                        <div className="">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-(--bg)">
                                    <tr className="text-xs font-semibold uppercase tracking-wide text-(--muted)">
                                        <th className="px-3 py-3.5">NAME</th>
                                        <th className="px-3 py-3.5">ORDERS</th>
                                        <th className="px-3 py-3.5">SPENT</th>
                                        <th className="px-3 py-3.5">STATUS</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-(--border-color)">
                                    {usersCustomerOrders.map((order) => (
                                        <tr key={order.id} className="transition-colors hover:bg-(--hover-bg)">
                                            <td className="px-3 py-5 font-inter">
                                                <div>
                                                    <h1 className='font-semibold'>{order.name}</h1>
                                                    <span className='text-sm text-(--muted)'>{order.phone}</span>
                                                </div>
                                            </td>
                                            <td className='px-3 py-5 font-inter'>{order.orders}</td>
                                            <td className='px-3 py-5 font-inter'>{order.spent}</td>
                                            <td className="px-3 py-5 font-inter">
                                                <span className={`inline-flex rounded-full px-2.5 py-1 text-sm font-semibold ${statusStyles[order.status]}`}>{order.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <section className="overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm">
                        <h3 className="border-b border-(--border-color) px-3 py-4 font-inter text-(--dark)">Who can do what</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full table-fixed  border-collapse ">
                                <thead className="bg-(--bg)">
                                    <tr className="text-left text-xs font-semibold uppercase tracking-wide text-(--muted)">
                                        <th className="w-1/2 font-inter px-5 py-4">Capability</th>
                                        <th className="w-1/5 font-inter px-5 py-4 text-center">Admin</th>
                                        <th className="w-1/5 font-inter px-5 py-4 text-center">Owner</th>
                                        <th className="w-1/5 font-inter px-5 py-4 text-center">Branch</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-(--bg)">
                                    <tr className="font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">View orders for own restaurant</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                    </tr>
                                    <tr className="font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">Accept, reject and advance orders</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                    </tr>
                                    <tr className="font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">Open / close the branch</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2  text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2  text-center text-(--brand)">●</td>
                                    </tr>
                                    <tr className=" font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">Edit menu, prices and stock</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2  text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2  text-center text-(--muted)">—</td>
                                    </tr>
                                    <tr className="font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">Create and pause discount codes</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--muted)">—</td>
                                    </tr>
                                    <tr className="font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">Invite staff and assign roles</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--muted)">—</td>
                                    </tr>
                                    <tr className="font-inter hover:bg-(--bg)">
                                        <td className="py-3 px-2 text-xs font-semibold text-(--muted)">View revenue reports and payouts</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--brand)">●</td>
                                        <td className="py-3 px-2 text-center text-(--muted)">—</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>

            {/* MOBILE */}
            <div className='grid md:hidden'>
                <div className='grid md:hidden grid-cols-[1fr_0.5fr] items-center justify-between'>
                    <p className='font-inter text-(--muted) text-sm md:text-md'>STAFF</p>
                    <button className=' rounded-4xl bg-(--brand-soft) text-(--brand) font-semibold'>+ Invite</button>
                </div>
                <div className=" md:block my-5 overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm">
                    <div className="">
                        <table className="w-full border-collapse text-left">
                            <tbody className="divide-y divide-(--border-color) flex flex-col">
                                {usersOrders.map((order) => (
                                    <tr key={order.id} className="transition-colors hover:bg-(--hover-bg) flex justify-between items-center px-2">
                                        <td className="px-5 py-5">
                                            <div className='flex gap-2 items-center'>
                                                <div className='w-9 h-9 rounded-full bg-(--brand) inline-flex items-center justify-center font-bold text-(--white)'>{order.name.slice(0, 1).toUpperCase()}</div>
                                                <div>
                                                    <h3 className='font-semibold'>{order.name}</h3>
                                                    <span className='text-sm'>{order.scop} ● </span>
                                                    <span className='text-sm'>{order.lastActive}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>{order.role}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <table className="w-full  text-left">
                    <tbody className="">
                        {usersCustomerOrders.map((order) => (
                            <tr key={order.id} className=" transition-colors hover:bg-(--hover-bg) flex justify-between items-center px-2 bg-white rounded-lg my-2">
                                <td className="px-5 py-5">
                                    <div className='flex gap-2 items-center'>
                                        <div>
                                            <h3 className='font-semibold'>{order.name}</h3>
                                            <span className='text-sm'>{order.orders} orders ● </span>
                                            <span className='text-sm'>{order.spent}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="">
                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>{order.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </>
    )
}

export default Users_roles;