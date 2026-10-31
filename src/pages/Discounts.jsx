import React, { useState } from 'react'
import SwitchButton from '../components/SwitchButton';

function Discounts() {

    const [formData, setFormData] = useState({code: "", "discount-type":"Percentage", value: "", cap: "", date: ""});

    const [error, setError] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value, })
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (
            !formData.code.trim() ||
            !formData.value.trim() ||
            !formData.cap.trim() ||
            !formData.date.trim()
        ) {
            setError("Please fill in all fields.");
            return;
        }

        setError("");
        const localData = JSON.parse(
            localStorage.getItem("localData") || "[]"
        );

        const userData = {
            code: formData.code.trim(),
            type: formData["discount-type"],
            value: formData.value,
            cap: formData.cap,
            date: formData.date,
        };

        localData.push(userData);
        localStorage.setItem("localData", JSON.stringify(localData));

        setFormData({ code: "", "discount-type": "Percentage", value: "", cap: "", date: "", });
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5 items-start justify-start">
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full border-collapse text-left">
                    <thead className="bg-slate-50">
                        <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            <th className="px-5 py-3.5">Code</th>
                            <th className="px-5 py-3.5">OFFER WHO GETS IT</th>
                            <th className="px-5 py-3.5">REDEEMED</th>
                            <th className="px-5 py-3.5">END</th>
                            <th className="px-5 py-3.5">LIVE</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                    
                        <tr  className="transition-colors hover:bg-slate-50">
                            <td className=" px-5 py-4 text-sm font-semibold text-teal-700">NOFEE</td>
                            <td className="flex gap-2 items-center py-4 text-sm font-medium text-slate-800">
                                <div className='flex flex-col'>
                                    <span>10% <br /> -</span>
                                    <span>max</span>
                                    <span>AFN</span>
                                    <span>200</span>
                                    <span>Percentage</span>
                                </div>
                                <span className='text-sm text-(--muted)'>New customer</span>
                            </td>
                            <td className=" py-4 text-sm ">
                                <h1>200/600</h1>
                                <span className='text-(--muted)'>45% of cap</span>
                            </td>
                            <td className=" py-4 text-sm text-(--muted)">3 Jun 2026</td>
                            <td className="">
                                <SwitchButton/>
                            </td>
                        </tr>
                </tbody>
                </table>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-6 text-xl font-bold text-slate-800">New discount code</h2>
                <form action="" onSubmit={handleSubmit}>
                    <div className="mb-5 flex flex-col gap-2">
                        <label htmlFor="code" className="text-xs font-semibold uppercase tracking-wide text-slate-500">Code</label>
                        <input onChange={handleChange} value={formData.code} type="text" id="code" name="code" placeholder="JUMA15" maxLength={8} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
                    </div>

                    <div className="mb-5 flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Type</label>

                        <div className="flex gap-3">
                            <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700 bg-(--brand)">
                                <input onChange={handleChange} type="radio" name="discount-type" value="Percentage" defaultChecked className="p-10" />
                                <span>Percentage</span>
                            </label>
                            <label className={`flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-(--border-color) p-3 text-sm font-medium text-(--white) bg-(--brand) `}>
                                <input onChange={handleChange} type="radio" name="discount-type" value="Fixed" className="" />
                                <span>Fixed</span>
                            </label>
                        </div>
                    </div>

                    <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="value" className="text-xs font-semibold uppercase tracking-wide text-slate-500">Value</label>
                            <input onChange={handleChange} value={formData.value} type="number" id="value" name="value" placeholder="10" min="0" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="cap" className="text-xs font-semibold uppercase tracking-wide text-slate-500">Cap</label>
                            <input onChange={handleChange} value={formData.cap} type="number" id="cap" name="cap" placeholder="200" min="0" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
                        </div>
                    </div>

                    <div className="mb-6 flex flex-col gap-2">
                        <label htmlFor="runs-until" className="text-xs font-semibold uppercase tracking-wide text-slate-500">Runs Until</label>
                        <input onChange={handleChange} value={formData.date} type="date" id="runs-until" name="date" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
                    </div>
                    <p className="text-md font-semibold tracking-wide my-3  text-red-600">{error}</p>
                    <button type="submit" className="w-full rounded-lg bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2">Create code</button>
                </form>
            </div>
        </div>
    );
}


export default Discounts