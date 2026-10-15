import React from 'react'

function StateCard({title, amount, percentage, className, percentageColor}) {

    const isPositive = percentage?.toString().startsWith("+");

    const badgeClass = isPositive ? percentageColor  || "text-emerald-600"
    : percentageColor || "text-rose-600";
    
  return (
    <div>
        <div className={`flex flex-col justify-start bg-white shadow shadow-gray-300 border border-gray-300 py-5 px-2 rounded-lg hover:border-sky-500 transition-all ${className}`}>
          <span className='text-sm font-medium text-gray-500'>{title}</span>
          <h1 className='text-2xl font-bold'>{amount}</h1>
          <span className= {`text-sm font-medium ${badgeClass} `}>{percentage}</span>
        </div>
    </div>
  )
}

export default StateCard;