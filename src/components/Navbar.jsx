import React from 'react'

const Navbar = ({label,...props}) => {
  return <>
    
    <div {...props} className='mt-7 animate-to-right'>
        <li className='hover:text-blue-400 cursor-pointer list-none hover:rotate-12 hover:skew-x-12 transition duration-1000'>{label}</li>
    </div>
  
  </>
}

export default Navbar
