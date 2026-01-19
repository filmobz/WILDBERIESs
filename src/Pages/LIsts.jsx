import React from 'react'

export default function LIsts() {
  return (
    <div className='bg-blue-900 rounded-2xl'>
        <div className='flex justify-between w-full text-white py-5 px-10'>
            <div>
           <p>Products image</p>
            </div>
            <p>Products name</p>
            <p>Products description</p>
            <p>Cost</p>
            <p>Time</p>
            <p>From</p>
            <p>To</p>
            <button className='bg-green-400 py-1 px-4 rounded-2xl'>Edit</button>
            <button className='bg-red-400 py-1 px-4 rounded-2xl'>Delete</button>

        </div>
    </div>
  )
}
