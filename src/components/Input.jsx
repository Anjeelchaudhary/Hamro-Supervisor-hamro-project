import React from 'react'

const Input = ({label,type,placeholder,className,value,name,...props}) => {
  return <>
  <div className='items-center justify-center my-4 mx-auto'>
   
  <input {...props} className={`${className} p-2 bg-black px-[10px] w-[285px] rounded-2xl border-none shadow-inner... mt-1`}
   type={type} placeholder={placeholder} name={name} value={value}/>

  <div className='h-[15px] px-3 text-[12px] font-semibold'>
    <label className='text-red-600'>{label}</label>
    </div>
  </div>
  </>
}

export default Input
