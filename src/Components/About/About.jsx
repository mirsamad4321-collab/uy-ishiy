import React, { useState } from 'react'
import flex from  './../../assets/image 1.png'


const About = () => {
  const [open, setOpen] = useState(false)

  const hund = () => {
    setOpen(!open)
  }
   return (
    <div>
      <h1 className='text-3xl ps-10 pt-20'>Hidden Component</h1>
      <div className='flex gap-10 ps-9 pt-10'>

       <div>
      <button className='bg-black w-30 h-10 rounded-xl text-white' onClick={hund}>Hidden</button>
       </div>
    

         <div>
      <button className='bg-[#5775F7] w-30 h-10 rounded-xl text-white' onClick={hund}>Show</button>
       </div>
       
      </div>
      <h1 className='ps-9 pt-5Hello my name is marslikbola text-3xl'>Hello my name is marslikbola</h1>
      <img  className='ps-10 pt-10' src={open ? flex : {flex} } alt="" />
    </div>
  )
}

export default About