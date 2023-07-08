import React, { useState } from 'react'
import TextArea from '../../components/TextArea'
import { Link } from 'react-router-dom'
import { PageRoutes } from '../../enum/routes.enum'

const Project = () => {
  const [addInfo, setAddInfo] = useState(true)

  return<>
  <div className='pr-[210px] pl-[480px]'>
    <div className='bg-black overflow-hidden w-full py-6 text-white mt-[-625px] rounded-3xl'>
    <div className=' flex flex-col items-center justify-center '>

     <div className=''>
          <div className=' h-[60px] w-[60px] rounded-[50%] overflow-hidden ml-[25%]'>
            <img src='users.png' className='object-cover h-[40px] w-[40px]  '/>
          </div>
          <div className='text-[20px] py-4'>
            Team Name
          </div>

         </div>
         <Link to={PageRoutes.INFO}>
          <div className='text-white px-[190px] bg-[#222] py-2'>
            <button className='uppercase'>{addInfo ? 'Add Info' : 'Edit Info'}</button>
          </div>
        </Link>
      </div>

       <div className='flex flex-col justify-center items-center py-[30px]'>
         <div>
          <label className='text-white text-[20px]'>Project Name -</label>
            <input className='rounded-[5px] text-black ml-2 py-2 w-[300px]'/>
          </div>
        
       </div>
       <div className='flex flex-col justify-center items-center py-[30px]'>
         <div>
          <label className='text-white text-[20px]'>Team Name -</label>
            <input className='rounded-[5px] text-black ml-2 py-2 w-[300px]'/>
          </div>
        
       </div>

       <div className='px-[80px] py-6'>
       <div className='px-[50px] h-[200px] w-full border rounded-xl'>
        
       </div>
       </div>
      
     </div>
  </div>
       
  </>
  
}

export default Project