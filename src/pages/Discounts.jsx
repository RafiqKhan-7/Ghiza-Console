import React, { useState, useEffect } from "react";
import SwitchButton from "../components/SwitchButton";

const API_BASE = "http://localhost:3000/api/discounts";


function Discounts() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [discounts, setDiscounts] = useState([]);
    const [formData, setFormData] = useState({
        code: "",
        discount_type: "Percentage",
        val: "",
        cap: "",
        date: "",
        live: true,
    });

    function getAuthHeaders() {
        const token = localStorage.getItem("token");
        console.log(token)
        return {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };
    }

    useEffect(() => {
        async function fetchDiscounts() {
            try {
                setFetching(true);
                const res = await fetch(`${API_BASE}`, {
                    headers: getAuthHeaders(),
                });
                const data = await res.json();

                if (!res.ok) {
                    setError(data.message || "Failed to load discount codes.");
                    return;
                }

                setDiscounts(Array.isArray(data.discounts) ? data.discounts : []);
            } catch (err) {
                console.error("Could not load discount items:", err);
                setError("Unable to connect to the server.");
            } finally {
                setFetching(false);
            }
        }

        fetchDiscounts();
    }, []);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "code" ? value.toUpperCase() : value,
        }));
    }

    // 2. Create a new discount code
    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (
            !formData.code.trim() ||
            !formData.val.toString().trim() ||
            !formData.cap.toString().trim() ||
            !formData.date.trim()
        ) {
            setError("Please fill in all fields.");
            return;
        }

        try {
            setLoading(true);
            const payload = {
                code: formData.code.trim().toUpperCase(),
                discount_type: formData.discount_type,
                val: Number(formData.val),
                cap: Number(formData.cap),
                date: formData.date,
                live: formData.live,
            };

            const res = await fetch(`${API_BASE}/create`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify(payload),
            });


            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Could not create discount code.");
                return;
            }

            if (data.discount) {
                setDiscounts((prev) => [data.discount, ...prev]);
            }

            setFormData({
                code: "",
                discount_type: "Percentage",
                val: "",
                cap: "",
                date: "",
                live: true,
            });
        } catch (err) {
            console.error("Create discount error:", err);
            setError("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    }

    // 3. Toggle live status in backend
    async function handleToggleLive(item) {
        const updatedLive = !item.live;

        // Optimistic UI update
        setDiscounts((prev) =>
            prev.map((d) => (d._id === item._id ? { ...d, live: updatedLive } : d))
        );

        try {
            const res = await fetch(`${API_BASE}/${item._id}`, {
                method: "PATCH", // Change to "PUT" if your router uses router.put("/:id", ...)
                headers: getAuthHeaders(),
                body: JSON.stringify({ live: updatedLive }),
            });

            const data = await res.json();

            if (!res.ok) {
                // Revert on failure
                setDiscounts((prev) =>
                    prev.map((d) => (d._id === item._id ? { ...d, live: item.live } : d))
                );
                setError(data.message || "Failed to update discount status.");
            }
        } catch (err) {
            console.error("Toggle status error:", err);
            setDiscounts((prev) =>
                prev.map((d) => (d._id === item._id ? { ...d, live: item.live } : d))
            );
            setError("Unable to connect to the server.");
        }
    }

    return (
        <div className="grid grid-cols-1 items-start justify-start gap-5 md:grid-cols-[2fr_1fr]">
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
                        {fetching ? (
                            <tr>
                                <td colSpan="5" className="px-5 py-6 text-center text-sm text-slate-500">
                                    Loading discount codes...
                                </td>
                            </tr>
                        ) : discounts.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-5 py-6 text-center text-sm text-slate-500">
                                    No discount codes created yet.
                                </td>
                            </tr>
                        ) : (
                            discounts.map((item) => (
                                <tr key={item._id} className="transition-colors hover:bg-slate-50">
                                    <td className="px-5 py-4 text-sm font-semibold text-teal-700">
                                        {item.code}
                                    </td>

                                    <td className="flex items-center gap-2 py-4 text-sm font-medium text-slate-800">
                                        <div className="flex flex-col">
                                            <span>
                                                {item.val}
                                                {item.discount_type === "Percentage" ? "%" : " AFN"}
                                            </span>
                                            <span>Max AFN {item.cap}</span>
                                            <span>{item.discount_type}</span>
                                        </div>
                                        <span className="text-sm text-(--muted)">New customer</span>
                                    </td>

                                    <td className="py-4 text-sm">{item.redeemed ?? 0}</td>
                                    <td className="py-4 text-sm text-(--muted)">
                                        {item.date ? item.date.slice(0, 10) : ""}
                                    </td>
                                    <td className="px-5 py-4">
                                        <div onClick={() => handleToggleLive(item)} className="inline-block cursor-pointer">
                                            <SwitchButton checked={item.live} onChange={() => { }} />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-6 text-xl font-bold text-slate-800">New discount code</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-5 flex flex-col gap-2">
                        <label
                            htmlFor="code"
                            className="text-xs font-semibold uppercase tracking-wide text-slate-500"
                        >
                            Code
                        </label>
                        <input
                            onChange={handleChange}
                            value={formData.code}
                            type="text"
                            id="code"
                            name="code"
                            placeholder="JUMA15"
                            maxLength={8}
                            className="w-full rounded-lg border border-(--border-color) px-3 py-2.5 text-sm uppercase outline-none transition focus:border-(--brand) focus:ring-2 focus:ring-(--brand)"
                        />
                    </div>

                    <div className="mb-5 flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Type
                        </label>

                        <div className="flex gap-3">
                            <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-(--brand) p-3 text-sm font-medium text-(--white)">
                                <input
                                    type="radio"
                                    name="discount_type"
                                    value="Percentage"
                                    checked={formData.discount_type === "Percentage"}
                                    onChange={handleChange}
                                />
                                <span>Percentage</span>
                            </label>
                            <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-(--border-color) bg-(--brand) p-3 text-sm font-medium text-(--white)">
                                <input
                                    type="radio"
                                    name="discount_type"
                                    value="Fixed"
                                    checked={formData.discount_type === "Fixed"}
                                    onChange={handleChange}
                                />
                                <span>Fixed</span>
                            </label>
                        </div>
                    </div>

                    <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="value"
                                className="text-xs font-semibold uppercase tracking-wide text-slate-500"
                            >
                                Value
                            </label>
                            <input
                                onChange={handleChange}
                                value={formData.val}
                                type="number"
                                id="value"
                                name="val"
                                placeholder="10"
                                min="0"
                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="cap"
                                className="text-xs font-semibold uppercase tracking-wide text-slate-500"
                            >
                                Cap
                            </label>
                            <input
                                onChange={handleChange}
                                value={formData.cap}
                                type="number"
                                id="cap"
                                name="cap"
                                placeholder="200"
                                min="0"
                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                            />
                        </div>
                    </div>

                    <div className="mb-6 flex flex-col gap-2">
                        <label
                            htmlFor="runs-until"
                            className="text-xs font-semibold uppercase tracking-wide text-slate-500"
                        >
                            Runs Until
                        </label>
                        <input
                            onChange={handleChange}
                            value={formData.date}
                            type="date"
                            id="runs-until"
                            name="date"
                            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                        />
                    </div>

                    {error && (
                        <p className="my-3 text-sm font-semibold tracking-wide text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                    >
                        {loading ? "Creating..." : "Create code"}
                    </button>
                </form>
            </div>

        </div>
    );
}
export default Discounts;