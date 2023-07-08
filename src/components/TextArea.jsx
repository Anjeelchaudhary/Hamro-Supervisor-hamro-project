import React from 'react'
import {
    Input,
    initTE,
  } from "tw-elements";
  
  initTE({ Input });

const TextArea = ({className,...props}) => {
  return <>
  <div className='flex items-center justify-center pt-2'>
  <label>Discription about your project</label>
  </div>
  <div className='relative mb-3 border mt-2 border-neutral-500  rounded-[10px]' data-te-input-wrapper-init>
  <textarea
  {...props}
    className="peer block min-h-[auto] h-[200px] w-full  border-0 bg-transparent px-7 py-[0.32rem] leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
    id="exampleFormControlTextarea1"
    rows="3"
    placeholder="Your message"></textarea>
  <label
    for="exampleFormControlTextarea1"
    className="pointer-events-none absolute left-7 top-0 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:peer-focus:text-primary"
    >At least 150 words</label>
</div>
  
  </>
}

export default TextArea