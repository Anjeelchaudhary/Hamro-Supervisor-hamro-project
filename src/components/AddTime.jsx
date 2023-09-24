import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { apiClient } from '../api'

const AddTime = ({ value, className, item, setSchedule, schedule, placeholder, ...props }) => {

  const [isSet, setIsSet] = useState(false)
  const [isItems, setIsItems] = useState({
    date: item.date,
    time: {
      from: '',
      to: ''
    }
  })


  useEffect(() => {
    apiClient.post("/schedule/ceate", isItems)
      .then((data) => {
        console.log(data)
      }).catch((error) => {
        return error
      })
  }, [isItems])

  const handleSet = (e) => {
    setIsSet(prev => !prev)

  }

  const handleEdit = () => {
    // console.log(item.id)
    setIsSet(prev => !prev)
    axios.put("", isItems)
      .then((data) => {
        console.log(data)
      }).catch((error) => {
        return error
      })
  }


  const handleDelete = () => {
    const newData = schedule.filter(data => data.id !== item.id)
    setSchedule(newData)

    axios.delete("")
      .then((data) => {
        console.log(data)
      }).catch((error) => {
        return error
      })
  }
  return <>

    <div className='flex justify-between items-center pr-[10px]'>
      <input disabled={isSet} name='fullDate'  {...props} value={item.date} className={`${className} text-black w-[130px] py-1 pl-[11px] rounded-[10px]`} />
      <div>
        <label className='text-white'>from</label>
        <input disabled={isSet} type='time' name='input' onChange={(e) => setIsItems(prev => {
          return {
            ...prev,
            from: e.target.value
          }
        })} value={isItems.from} className='rounded-[5px] ml-3 py-[3px] ' />
      </div>
      <div>
        <label className='text-white'>to</label>
        <input disabled={isSet} onChange={(e) => setIsItems(prev => {
          return {
            ...prev,
            to: e.target.value
          }
        })} value={isItems.to} type='time' name='input' className='rounded-[5px] ml-3 py-[3px] ' />
      </div>
      <div className='flex'>
        {
          isSet ? <button onClick={handleSet} className='bg-blue-500 px-3 py-1 rounded-[10px]'>Edit</button>
            :
            <button onClick={handleEdit} className='bg-blue-500 px-3 py-1 rounded-[10px]'>Set</button>
        }

        <button onClick={handleDelete} className='bg-blue-500 px-2 py-1 ml-4 rounded-[10px]'>Delete</button>
      </div>
    </div>


  </>
}

export default AddTime
