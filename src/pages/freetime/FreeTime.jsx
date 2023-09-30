import { useMutation, useQuery } from '@tanstack/react-query'
import React, { useEffect, useState } from 'react'
import { get_freetime } from '../../api'

const FreeTime = () => {

  const [schedule, setSchedule] = useState([])

  const { isLoading, data, mutate } = useQuery(['freetime'], get_freetime, {
    onSuccess: (response) => {
      console.log(response)
      // setSchedule(data)
      // console.log('getting data')
    },
    onError: error => {
      console.log('error', error.response)
    }
  })
  
  if(isLoading){
    <h1>Loading........</h1>
  }
  
  const helloHandle = () => {
    // mutate()
    // console.log(schedule)
  }


  return <>
    <div className='flex justify-between items-center pr-[10px]'>
      <button onClick={helloHandle}>hellow</button>
      {/* {
        schedule.map((item) => (
          <div>
            {item?.time.from}
          </div>
        ))
      } */}
    </div>


  </>
}

export default FreeTime