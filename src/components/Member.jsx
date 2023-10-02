import React from 'react'

const Member = ({profile,name,role}) => {
  return (
    <div className='flex pt-[15px] justify-between'>
        <div className='flex'>

            <div className='md:h-[30px] md:w-[30px] rounded-[50%] overflow-hidden'>
            <img src={profile ? profile : 'users.png'} className='object-cover md:h-[40px] md:w-[40px]  '/>
          </div>
           <div className='pl-4'>
            <h3 className='text-white text-[15px]'>{name}</h3>
            <p className='text-[#7b7b7b] text-[12px]'>{role}</p>
          </div>
        </div>
          <div className='md:h-[30px] md:w-[30px] flex items-center justify-center rounded-[50%] ml-[50%] bg-[#4863A0] hover:cursor-pointer'>
          <div className=' md:h-[20px] md:w-[20px] rounded-[50%] overflow-hidden'>
            <img src='message.png' className='object-cover'/>
           </div>
          </div>
        </div>
  )
}

export default Member