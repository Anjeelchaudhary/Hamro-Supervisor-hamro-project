import React from 'react'

const Navbar = ({label,...props}) => {
  return <>
    
    <div {...props} className='mt-7 text-[1.1rem] pr-10 '>
        <p className=' cursor-pointer'>{label}</p>
    </div>
  
  </>
}

export default Navbar
