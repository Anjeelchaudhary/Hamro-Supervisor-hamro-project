import React from 'react'
import {
    Input,
    initTE,
  } from "tw-elements";
  
  initTE({ Input });

const TextArea = ({className,...props}) => {
  return <>
  <div className='relative mb-3 border border-neutral-500  rounded-[10px] text-black' data-te-input-wrapper-init>
  <textarea
  {...props}
    className={`peer block md:min-h-[auto] md:h-[200px] md:w-full border-0 bg-transparent px-7 py-[0.32rem] leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0 ${className ?? ''}`}
    id="exampleFormControlTextarea1"
    rows="3"
    placeholder="Your message"></textarea>
 
</div>
  
  </>
}

export default TextArea