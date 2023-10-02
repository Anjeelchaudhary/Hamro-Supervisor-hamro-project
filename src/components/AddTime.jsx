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


  const postSchedule = async () => {

    await apiClient.post("/schedule/create", isItems)
      .then((data) => {
        console.log(data)
      }).catch((error) => {
        console.log('error', error)
      })
  }

  const handleSet = (e) => {
    postSchedule()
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
  // console.log('===checking date', item.date)
  // console.log('===checking from', isItems.time.from)

  return <>

    <div className='flex justify-between items-center pr-[10px]'>
      <input
        disabled={isSet}
        name='fullDate'  {...props}
        value={item.date}
        className={`${className} text-black md:w-[130px] py-1 pl-[11px] rounded-[10px]`}
        onChange={() => changeHandle()} />
      <div>

        <label className='text-white'>from</label>

        <input
          disabled={isSet}
          type='time'
          name='input'
          onChange={(e) => setIsItems(prev => {
            return {
              ...prev,
              time: {
                from: e.target.value
              }

            }
          })}
          value={isItems.time.from}
          className='rounded-[5px] ml-3 py-[3px] ' />
      </div>

      <div>
        <label className='text-white'>to</label>
        <input
          disabled={isSet}
          onChange={(e) => setIsItems(prev => {
            return {
              ...prev,
              time: {
                to: e.target.value
              }
            }
          })} value={isItems.time.to} type='time' name='input' className='rounded-[5px] ml-3 py-[3px] ' />
      </div>

      <div className='flex'>
        {
          isSet ? <button onClick={handleEdit} className='bg-blue-500 px-3 py-1 rounded-[10px]'>Edit</button>
            :
            <button onClick={handleSet} className='bg-blue-500 px-3 py-1 rounded-[10px]'>Set</button>
        }

        <button onClick={handleDelete} className='bg-blue-500 px-2 py-1 ml-4 rounded-[10px]'>Delete</button>
      </div>
    </div>


  </>
}

export default AddTime
