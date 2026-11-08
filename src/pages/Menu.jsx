import React, { useState, useEffect } from 'react'
import "../App.css"
import SwitchButton from "../components/SwitchButton";
import { RxCross2 } from "react-icons/rx";

function Menu() {
  const [add, setAdd] = useState(false)
  const [formData, setFormData] = useState({ section: "", item: "", desc: "", price: "",status: "Available",  stock: false })
  const [userData, setUserData] = useState(() => {
  try {
    const savedData = JSON.parse(localStorage.getItem("menuItems"));
    return Array.isArray(savedData) ? savedData : [];
  } catch (error) {
    console.error("Could not load menu items:", error);
    return [];
  }
});

  useEffect(() => {
    localStorage.setItem("menuItems", JSON.stringify(userData));
  }, [userData]);


  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value, })
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.section.trim() ||
      !formData.item.trim() ||
      !formData.desc.trim() ||
      !formData.price.trim()
    ) {
      console.log("Please fill in all fields.");
      return;
    }

    setUserData(prev => [...prev, { ...formData }]);

    setFormData({
      section: "", item: "", desc: "", price: "",status: "Available", stock: true
    });

    setAdd(false);
  }


  return (
    <div className=''>
      <div className='flex justify-between items-center'>
        <p className='text-sm md:text-lg'>Changes go live in the customer app immedately.</p>
        <button className='hidden md:block p-2 bg-(--hieghtest-day) text-(--white) rounded-4xl font-semibold cursor-pointer' onClick={() => setAdd(true)} >+ Add item</button>
        <button className='block md:hidden py-1 px-2  bg-(--hieghtest-day) text-(--white) rounded-full text-sm cursor-pointer' onClick={() => setAdd(true)}>+ Add</button>
      </div>
      <div className='hidden sm:block'>
        <table className='w-full text-left border-collapse bg-(--white) my-5 overflow-hidden rounded-2xl'>
          <thead className='bg-(--bg)'>
            <tr className='text-xs font-semibold uppercase tracking-wide text-slate-500'>
              <th className='px-5 py-3.5'>SECTION</th>
              <th className='px-5 py-3.5'>ITEM</th>
              <th className='px-5 py-3.5'>PRICE</th>
              <th className='px-5 py-3.5'>STATUS</th>
              <th className='px-5 py-3.5'>IN STOCK</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-(--bg)'>
            {
              userData.map((item, index) => (
                <tr key={index} className="transition-colors hover:bg-(--bg)">
                  <td className=' px-5 py-4 text-sm font-semibold text-teal-700'>{item.section}</td>
                  <td className=' px-5 py-4 text-sm font-medium text-slate-800'>{item.item}<br />{item.desc}.</td>
                  <td className=' px-5 py-4 text-sm font-medium text-slate-800'>AFG {item.price}</td>
                  <td className={`px-5 py-4 text-sm font-medium  ${item.status ==="Available"? "text-(--ok)":"text-(--danger)"}`}>
                    {item.status}
                  </td>

                  <td className="px-5 py-4">
                    <SwitchButton/>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE */}
      <div className='block sm:hidden'>
        <table className='w-full text-left border-collapse bg-(--white) my-5 rounded-lg'>
          <tbody className='divide-y divide-slate-100'>
            {userData.map((item) => {
              <tr className="transition-colors hover:bg-slate-50">
                <td className='flex justify-between items-center px-5 py-4'>
                  <div>
                    <h1>{item.item}</h1>
                    <span className={`text-(--muted)`}>{item.section} •</span><span className={`${item.status === "Available"? "text-(--ok)":"text-(--danger)" }`}>
                      {item.status}
                    </span>
                  </div>
                  <div className='flex justify-between items-center gap-2'>
                    <h1 className='font-bold'>AFG {item.price}</h1>
                    <SwitchButton />
                  </div>
                </td>
              </tr>
            })}
          </tbody>
        </table>
      </div>

      {/* ADD ITEMS  */}
      <div className={`fixed inset-0 z-50 items-start justify-center bg-gray-500/50 ${add ? "flex" : "hidden"
        }`}>
        <form onSubmit={handleSubmit}
          className="mt-10 w-96 rounded-xl bg-white p-6 shadow-xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800"> Add New Section</h2>

            <button type="button" onClick={() => setAdd(false)} className="text-2xl text-(--danger) bg-(--danger-bg) rounded-full transition hover:scale-110"><RxCross2 /></button>
          </div>

          <div className="flex flex-col gap-4">
            <input type="text" placeholder="SECTION NAME" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-(--brand)" onChange={handleChange} name='section' value={formData.section} />

            <input type="text" placeholder="ITEMES NAME" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-(--brand)" onChange={handleChange} name='item' value={formData.item} />

            <textarea name="desc" rows={5} id="" className='border border-(--border-color) outline-none p-1 text-sm rounded-lg focus:border-(--brand)' onChange={handleChange} value={formData.desc}></textarea>

            <input type="number" placeholder="" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-(--brand)" onChange={handleChange} name='price' value={formData.price} />
          </div>
          <select name="status" value={formData.status} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 my-2 py-3"
          >
            <option value="Available">Available</option>
            <option value="Unavailable">Unavailable</option>
          </select>
          <button type="submit" className="mt-6 w-full rounded-lg bg-(--brand) py-3 font-semibold text-white transition hover:opacity-90">Add Section</button>
        </form>
      </div>
    </div>
  )
}

export default Menu