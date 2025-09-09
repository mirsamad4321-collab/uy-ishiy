import React, { useState } from 'react'

const Header = () => {
  const [counter, setCounter] = useState(0)
  return (
    <>
      <div className=''>
         <h1 className='text-4xl ps-10 pt-10'>Counter</h1>
        <div className='ps-50 pt-20 '>
        <button className='bg-[#D9D9D9]  w-20 h-10 rounded-xl' onClick={() => setCounter(prev => prev + 1)}>+</button>
        <span className='text-3xl'>{counter}</span>
        <button className='bg-[#D9D9D9]  w-20 h-10 rounded-xl' onClick={() => setCounter(prev => prev <= 0 ? prev : prev - 1)}>-</button>
      </div>
      </div>
    
    </>



  )
}

export default Header