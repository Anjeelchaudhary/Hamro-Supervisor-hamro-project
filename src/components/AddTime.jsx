import React, { useState } from 'react'

const AddTime = ({value,className,item,setSchedule,schedule,placeholder,...props}) => {

  const [isSet,setIsSet] = useState(false)
 

  const handleSet = () => {
  console.log(item.id)
  setIsSet(prev => !prev)
  
} 


const handleDelete = () => {
  const newData = schedule.filter(data => data.id !== item.id)
  setSchedule(newData)
}
  return <>
  
         <div className='flex justify-between items-center pr-[10px]'>n
          <input  disabled={isSet} name='fullDate'  {...props} value={item.date} className={`${className} text-black w-[130px] py-1 pl-[11px] rounded-[10px]`}/>
            <div>
              <label className='text-white'>from</label>
              <input disabled={isSet}  type='time'  name='input' value={item.from} className='rounded-[5px] ml-3 py-[3px] '/>
            </div>
            <div>
              <label className='text-white'>to</label>
              <input  disabled={isSet} value={item.to} type='time' name='input' className='rounded-[5px] ml-3 py-[3px] '/>
            </div>
            <div className='flex'>
              <button onClick={handleSet} className='bg-blue-500 px-3 py-1 rounded-[10px]'>{isSet ? "Edit" : "Set"}</button>
              <button onClick={handleDelete} className='bg-blue-500 px-2 py-1 ml-4 rounded-[10px]'>Delete</button>
            </div>
        </div>
  
  
  </>
}

export default AddTime
