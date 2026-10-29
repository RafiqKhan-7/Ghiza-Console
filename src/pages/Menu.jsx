import React from 'react'
import "../App.css"
import SwitchButton from "../components/SwitchButton"
function Menu() {
  return (
    <div className=''>
      <div className='flex justify-between items-center'>
        <p className='text-sm md:text-lg'>Changes go live in the customer app immedately.</p>
        <button className='hidden md:block p-2 bg-(--hieghtest-day) text-(--white) rounded-4xl font-semibold cursor-pointer'>+ Add item</button>
         <button className='block md:hidden py-1 px-2  bg-(--hieghtest-day) text-(--white) rounded-full text-sm cursor-pointer'>+ Add</button>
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
          <tr className="transition-colors hover:bg-(--bg)">
            <td className=' px-5 py-4 text-sm font-semibold text-teal-700'>Popular</td>
            <td className=' px-5 py-4 text-sm font-medium text-slate-800'>Chapli Kabab <br /> Lorem ipsum dolor sit amet.</td>
            <td className=' px-5 py-4 text-sm font-medium text-slate-800'>AFG 450</td>
            <td className=' px-5 py-4 text-sm font-medium text-(--ok)'>Available</td>
            <td className=' px-5 py-4'>
              <SwitchButton  />
            </td>
          </tr>
          <tr className="transition-colors hover:bg-slate-50">
            <td className=' px-5 py-4 text-sm font-semibold text-teal-700'>Popular</td>
            <td className=' px-5 py-4 text-sm font-medium text-slate-800'>Chapli Kabab <br /> Lorem ipsum dolor sit amet.</td>
            <td className=' px-5 py-4 text-sm font-medium text-slate-800'>AFG 450</td>
            <td className=' px-5 py-4 text-sm font-medium text-(--ok)'>Available</td>
            <td className=' px-5 py-4'>
              <SwitchButton  />
            </td>
          </tr>
          <tr className="transition-colors hover:bg-slate-50">
            <td className=' px-5 py-4 text-sm font-semibold text-teal-700'>Popular</td>
            <td className=' px-5 py-4 text-sm font-medium text-slate-800'>Chapli Kabab <br /> Lorem ipsum dolor sit amet.</td>
            <td className=' px-5 py-4 text-sm font-medium text-slate-800'>AFG 450</td>
            <td className=' px-5 py-4 text-sm font-medium text-(--ok)'>Available</td>
            <td className=' px-5 py-4'>
              <SwitchButton  />
            </td>
          </tr>
        </tbody>
      </table>
      </div>

      {/* MOBILE */}
      <div className='block sm:hidden'>
      <table className='w-full text-left border-collapse bg-(--white) my-5 rounded-lg'>
        <tbody className='divide-y divide-slate-100'>
          <tr className="transition-colors hover:bg-slate-50">
            <td className='flex justify-between items-center px-5 py-4'>
              <div>
                <h1>Chapli Kabab</h1>
                <span className='text-(--muted)'>Popular •</span><span className='text-(--ok) font-semibold'>Available</span>
              </div>
              <div className='flex justify-between items-center gap-2'>
                <h1 className='font-bold'>AFG 350</h1>
              <SwitchButton  />
              </div>
            </td>
          </tr>
          <tr className="transition-colors hover:bg-slate-100">
            <td className='flex justify-between items-center px-5 py-4'>
              <div>
                <h1>Chapli Kabab</h1>
                <span className='text-(--muted)'>Popular •</span><span className='text-(--ok) font-semibold'>Available</span>
              </div>
              <div className='flex justify-between items-center gap-2'>
                <h1 className='font-bold'>AFG 350</h1>
              <SwitchButton  />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  )
}

export default Menu