import React from 'react'

const Option = ({label,value,...props}) => {
  return <>
  
  <option {...props} value={value}>{label}</option>
                   
  </>
}

export default Option
