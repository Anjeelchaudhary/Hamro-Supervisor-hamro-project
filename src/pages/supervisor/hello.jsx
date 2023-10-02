import React, { useEffect, useState } from 'react'
import { Link, useNavigate, } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Calendar from 'react-calendar'
import { formatDate } from 'react-calendar/dist/cjs/shared/dateFormatter'
import 'react-calendar/dist/Calendar.css';
import moment from 'moment'
import AddTime from '../../components/AddTime'

import { PageRoutes } from '../../enum/routes.enum'
const Supervisor = () => {

  
  return <>
    {/* {console.log(date)} */}
    <section className='md:h-[100vh] md:w-auto bg-[#222] pt-4 overflow-hidden'>

      <div className='bg-black mt-4 text-white ml-[170px] mr-[62%] pb-[270px] rounded-3xl pt-[.5px]'>
        <div className='flex flex-col justify-center items-center text-white py-[20px] bg-[#222] m-2 rounded-2xl'>
          <div className=' md:h-[40px] md:w-[40px] rounded-[50%] overflow-hidden'>
            <img src='users.png' className='object-cover md:h-[40px] md:w-[40px] ' />
          </div>
          <div className='flex flex-col justify-center items-center'>
            <h2 className=''>Name</h2>
            {/* <p className='text-[13px]'>contact number</p>
            <p className='text-[13px]'>email@gmail.com</p> */}
          </div>
          <div className='ml-[-30px] mr-[-17px] flex pt-3'>
            <div className='flex items-center justify-center md:h-[25px] md:w-[30px] rounded-[50%] overflow-hidden bg-blue-500 m-[8px] hover:cursor-pointer'>
              <img src='audio.png' className='object-cover h-[20px] w-[20px]  ' />
            </div>
            <div className='flex items-center justify-center md:h-[25px] md:w-[30px] rounded-[50%] overflow-hidden bg-blue-500 m-[8px] hover:cursor-pointer'>
              <img src='video.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
            </div>
            <div className='flex items-center justify-center md:h-[25px] md:w-[30px] rounded-[50%] overflow-hidden bg-blue-500 m-[8px] hover:cursor-pointer'>
              <img src='dots.png' className='object-cover md:h-[20px] md:w-[20px]  ' />
            </div>
          </div>
        </div>
      </div>
      <div>
       
       
      </div>


    </section>

  </>
}

export default Supervisor
