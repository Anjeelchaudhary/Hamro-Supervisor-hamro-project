import React, { useState } from 'react'

const FreeTime = () => {
const [time, setTime] = useState([])
const [isBook, setIsBook] = useState(false)

const handleBook = () =>{
  setIsBook(prev => !prev)
}
const clickHere = (item) =>{
    // console.log("clicked here")
    setTime([...time,{
        // id: uuidv4(),
         item : item
    }])
}

  return <>
   <div className='pr-[150px] pl-[430px] pb-[30px]'>
   <div className='bg-black overflow-hidden text-white mt-[-605px] rounded-3xl  pb-[70px] pt-[10px]'>
    <button onClick={clickHere}>click here</button>
          { 
              time.map((item)=> (
            
                <div className='flex justify-between items-center max-h[500px] mt-[30px] pr-[80px] pl-[80px]'>
                <input value={''} className='text-black w-[130px] py-2 pl-[11px] rounded-[10px]'/>
                <div>
                 <label className='text-white text-[20px]'>from:</label>
                 <input className='rounded-[5px] ml-1 py-2  w-[130px]'/>
                 </div>
                 <div>
                   <label className='text-white text-[20px]'>to:</label>
                  <input name='input' className='rounded-[5px] ml-1 py-2  w-[130px]'/>
                 </div>
                 <div className='flex pr-auto pl-[50px]'>
                  <button onClick={handleBook} className='text-[20px] bg-blue-500 px-2 py-2 w-[80px] rounded-[10px]'>{isBook ? "Booked" : "Book"}</button>
                  <button className='bg-blue-500 px-3 py-2 ml-6 rounded-[10px] text-[20px]'>Delete</button>
                 </div>
                 </div>
              ))
            }
            </div> 
  </div>
  
  </>
}

export default FreeTime