import React from "react";
import "../index.css"
import "../App.css"

function Orders() {
  const orders = [
    {
      id: "#TS-0930",
      customer: "Asif Khan",
      payment: "AFHGAN BANK",
      total: "AFN 400",
      status: "Accept",
    },
    {
      id: "#SH-4930",
      customer: "Shakir",
      payment: "AZIZI BANK",
      total: "AFN 360",
      status: "Accept",
    },
    {
      id: "#SF-7130",
      customer: "Javeed Ahmad",
      payment: "HesabPay",
      total: "AFN 280",
      status: "Accept",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5 items-start justify-start">
      <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 my-5 px-3">
          <span className="bg-(--hieghtest-day) text-(--bg) py-1 px-2 rounded-2xl">New • 1</span>
          <span className="bg-(--border-color) text-(--dark) py-1 px-2 rounded-2xl">Prepering • 1</span>
          <span className="bg-(--border-color) text-(--dark) py-1 px-2 rounded-2xl">Ready • 1</span>
          <span className="bg-(--border-color) text-(--dark) py-1 px-2 rounded-2xl">Completed • 1</span>
        </div>
        <div className="">
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3.5">ORDER</th>
                <th className="px-5 py-3.5">CUSTOMER & ITEMS</th>
                <th className="px-5 py-3.5">PAYMENT</th>
                <th className="px-5 py-3.5">TOTAL</th>
                <th className="px-5 py-3.5">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-slate-50">
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-teal-700"> {order.id}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">{order.customer}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{order.payment}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">{order.total}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1.5 bg-(--hieghtest-day) text-xs font-semibold text-(--white) `}>{order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800">
            #SF-5455<span className="rounded-full bg-sky-100 px-2 py-1 text-xs font-medium text-sky-700">New</span>
          </h3>
          <span className="mt-1 block text-sm text-slate-600">1. Chapli Kabab</span>
        </div>

        {/* Total Payment */}
        <div className="flex items-center justify-between"> 
          <span className="text-xs text-slate-500">Total • HesabPay</span>
          <h3 className="text-lg font-bold text-slate-800">AFN 250</h3>
        </div>

        {/* Customer Details */}
        <div className="flex flex-col gap-1 border-y border-(--border-color) py-2">
          <span className="text-xs font-semibold text-slate-500">CUSTOMER</span>
          <strong className="text-md font-bold">Khan</strong>
          <span className="text-sm text-(--muted) ">+93789828490</span>
          <span className="text-sm text-(--muted)">Delivery Lane-3 Kot-e-Sungi</span>
        </div>
          <p className="inline-block text-sm "><span>No Salad</span></p>
        <div className="flex flex-col gap-2">
          <button className="w-full rounded-lg bg-(--brand) px-4 py-2.5 text-sm font-semibold text-white hover:bg-(--brand-hover)">
            Accept order
          </button>

          <button className="w-full rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100">
            Reject and refund
          </button>
        </div>

      </div>
    </div>
  );
}

export default Orders;
