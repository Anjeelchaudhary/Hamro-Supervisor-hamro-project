import React, { useEffect, useState } from 'react'
import { Link, useNavigate, } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Calendar from 'react-calendar'
import { formatDate } from 'react-calendar/dist/cjs/shared/dateFormatter'
import 'react-calendar/dist/Calendar.css';
import moment from 'moment'
import AddTime from '../../components/AddTime'
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-hot-toast'
const Supervisor =  () => {

  const [date, setDate] = useState(new Date())
  const [isTime, setIsTime] = useState({
    selectTime : ""
  })
  const [schedule, setSchedule] = useState([])

    const navigate = useNavigate()
    const handleLogOut = () =>{
        console.log("clear")
        sessionStorage.removeItem('token')
        localStorage.removeItem('token')
        sessionStorage.clear()
        localStorage.clear()
        navigate(PageRoutes.LOGIN)
      }

      useEffect(()=>{
          setIsTime(moment(date).format('MMMM Do YYYY'))
         
      },[date])

      const formatLongDate  = (locale,date) => {
        // console.log(locale,date)
       return formatDate(date, 'dd MMM YYYY')

      }
     const handleDateChange = (date) => {
      console.log('setting date in caendar  ')
      if(schedule.length === 5) {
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
  return <>
   {/* {console.log(date)} */}
  <section className='h-[100vh] w-auto bg-[#222] pt-4 overflow-hidden'>
      <div className='text-white p-4 pl-9 rounded-[40px] text-[18px] flex justify-between bg-black ml-[170px] mr-[170px]'>
         <div className=' h-[80px] w-[80px] ml-10 rounded-[50%] overflow-hidden'>
            <img src='hamro.png' className='object-cover'/>
          </div>
        <div className='flex ml-[-20px]'>
        <div className='ml-7'>
        <Link>
            <Navbar label='Home'/>
        </Link>
        </div>
      
        <div className='ml-16'>
        <Link>
            <Navbar label='Team'/>
        </Link>
        </div>

        <div className='ml-16'>
        <Link>
            <Navbar label='Notification'/>
        </Link>
        </div>

        <div className='ml-16'>
        <Link>
            <Navbar label='Setting'/>
        </Link>
        </div>
        </div>
       
        {/* <Link  className='text-[16px] mt-[100px]'> */}
           <div className='text-blue-500 cursor-pointer mr-[150px] mt-3 mb-4 flex justify-center items-center' onClick={handleLogOut}>Logout</div>
        {/* </Link> */}
      </div>
     
      <div className='bg-black mt-4 text-white ml-[170px] mr-[62%] pb-[375px] rounded-3xl pt-[.5px]'>
      <div className='flex-col px-[35%] text-white py-[20px] bg-[#222] m-2 rounded-2xl'>
          <div className=' h-[40px] w-[40px] rounded-[50%] overflow-hidden ml-[25%]'>
            <img src='users.png' className='object-cover h-[40px] w-[40px]  '/>
          </div>
          <div>
            <h2 className='pl-[25%]'>Name</h2>
            <p className='text-[13px]'>contact number</p>
            <p className='text-[13px] ml-[-8px]'>email@gmail.com</p>
          </div>
          <div className='ml-[-30px] mr-[-17px] flex pt-3'>
          <div className='flex items-center justify-center h-[28px] w-[50px] rounded-[50%] overflow-hidden bg-blue-500 m-[10px] hover:cursor-pointer'>
            <img src='audio.png' className='object-cover h-[20px] w-[20px]  '/>
          </div>
          <div className='flex items-center justify-center h-[28px] w-[50px] rounded-[50%] overflow-hidden bg-blue-500 m-[10px] hover:cursor-pointer'>
            <img src='video.png' className='object-cover h-[20px] w-[20px]  '/>
          </div>
          <div className='flex items-center justify-center h-[28px] w-[50px] rounded-[50%] overflow-hidden bg-blue-500 m-[10px] hover:cursor-pointer'>
            <img src='dots.png' className='object-cover h-[20px] w-[20px]  '/>
          </div>
          </div>
        </div>
        </div>
        <div className='  mt-[-590px] rounded-3xl ml-[40%] mr-[90px] '>
          
        <Calendar  onChange={handleDateChange} value={isTime.selectTime} className='w-[45rem]  cursor-pointer px-[50px] rounded-2xl'/>
        </div>
      <div className='pl-[40%] pr-[12.5%]'>
        <div className='bg-black rounded-xl'>
          { 
              schedule.map((item)=> (
              <div key={item.id} className='bg-black pl-1 mt-2 py-3 rounded-xl'>
                  <AddTime setSchedule={setSchedule} item={item} schedule={schedule} value={isTime}  placeholder='day/month/year' />     
              </div>      
              ))
            }
        </div>
      </div>
           
       
  </section>
  
  </>
}

export default Supervisor
