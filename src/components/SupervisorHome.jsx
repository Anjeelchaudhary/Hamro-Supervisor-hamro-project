import React, { useEffect, useState } from 'react'
import Calendar from 'react-calendar'
import { AiOutlineSend } from 'react-icons/ai'
import AddTime from './AddTime'
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'

const SupervisorHome = () => {

  const [date, setDate] = useState(new Date())
  const [isTime, setIsTime] = useState({
    selectTime: ""
  })
  const [schedule, setSchedule] = useState([])

  const navigate = useNavigate()
  const handleLogOut = () => {
    console.log("clear")
    sessionStorage.removeItem('token')
    localStorage.removeItem('token')
    sessionStorage.clear()
    localStorage.clear()
    navigate(PageRoutes.LOGIN)
  }

  useEffect(() => {
    setIsTime(moment(date).format('MMMM Do YYYY'))

  }, [date])

  const formatLongDate = (locale, date) => {
    // console.log(locale,date)
    return formatDate(date, 'dd MMM YYYY')

  }
  const handleDateChange = (date) => {
    console.log('setting date in caendar  ')
    if (schedule.length === 4) {
      return toast.error("Max schedule reached!")
    }

    setDate(date)
    setSchedule(prev => {
      return [
        ...prev,
        {
          id: uuidv4(),
          date: date
        }
      ]
    })
  }
  const handleClick = (e) => {
    console.log(e)
  }

  return (
    <div className='flex pl-3 py-2 md:h-screen'>
      <div className='overflow-scroll scrollbar-none text-white rounded-2xl border-zinc-400 border shadow-xl'>
        <div className='flex space-x-28 shadow-md'>
          <div className="flex items-center pl-5 ">
            <div className=' md:h-[30px] md:w-[30px] rounded-[50%]'>
              <img src='/hello' className='object-cover md:h-[40px] md:w-[40px]  ' />
            </div>
          </div>
          <div className=' flex items-center'>
            <div className='flex items-center justify-center md:h-[28px] md:w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
              <img src='audio.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
            </div>
            <div className='flex items-center justify-center h-[28px] w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
              <img src='video.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
            </div>
            <div className='flex items-center justify-center h-[28px] w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
              <img src='dots.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
            </div>
          </div>
        </div>
        <div className="md:h-[410px] text-black">
          message
        </div>
        <form>
          <div className="flex md:w-full bg-zinc-300 items-center">
            <input type="text" placeholder="text" className="bg-zinc-300 md:w-full py-2 rounded-[2%] focus:outline-none text-black px-3" />
            <AiOutlineSend size={30} className="text-blue-600 cursor-pointer" />
          </div>
        </form>
      </div>
      <div className='md:pl-3'>
        <div className='bg-slate-800 md:rounded-3xl text-white md:py-3'>
          <Calendar onChange={handleDateChange} value={isTime.selectTime} className='cursor-pointer px-16 rounded-2xl' />
        </div>

        <div className=''>
          <div className=' rounded-xl'>
            {
              schedule.map((item) => (
                <div key={item.id} className='bg-slate-800 md:pl-1 md:mt-3 md:py-4 rounded-xl'>
                  <AddTime setSchedule={setSchedule} item={item} schedule={schedule} value={isTime} placeholder='day/month/year' />
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default SupervisorHome