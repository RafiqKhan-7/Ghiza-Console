import React from 'react'

function Payouts() {
  return (
    <div className='flex flex-col'>
        <div className='flex justify-between items-center bg-(--brand)'>
            <div className='text-(--white)'>
                <p>NEXT PAYOUT • MONDAY</p>
                <h1>AFN 532,875</h1>
                <p>Azizi Bank • **** 20394 • 20% platform fee applied</p>
            </div>
            <div>
                <button className=''>Download statement</button>
            </div>
        </div>
    </div>
  )
}

export default Payouts