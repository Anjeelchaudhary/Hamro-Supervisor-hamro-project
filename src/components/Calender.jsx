import React, { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css';


const Calender = ({value,className,...props}) => {
   
  return <>
  
  <div>
    <Calendar {...props} value={value} className={className} />
  </div>
  
  </>
}

export default Calender
