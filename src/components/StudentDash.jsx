import { Link } from "react-router-dom"
import { PageRoutes } from "../enum/routes.enum"
import useAuth from "../hooks/useAuth"
import InviteMember from "./InviteMember"
import Member from "./Member"
import { useEffect, useState } from "react"

const StudentDash = ({onChange,...props}) =>{
const {user,isAuthenticated,team,member} = useAuth()
const [userInfo,setUserInfo] = useState({
  name: '',profile: '',email: ''
})

useEffect(()=> {
  isAuthenticated && setUserInfo(user)
  console.log('user is changing',user)
},[user,isAuthenticated])
console.log(user,isAuthenticated)
    const changeTime = ()=>{
      
    }

    return <>
    
     <div className='bg-black overflow-hidden text-white mt-[-645px] ml-[430px] mr-[685px] pb-[398px] rounded-3xl pt-[.5px]'>
        <div className='flex-col px-[35%] py-[20px] bg-[#222] m-2 rounded-2xl'>
          <div className=' h-[40px] w-[40px] rounded-[50%] overflow-hidden ml-[25%]'>
            <img src={userInfo.profile} className='object-cover h-[40px] w-[40px]  '/>
          </div>
        <p>
          </p> 
          <div className="flex flex-col justify-center items-center ">
            <h2 className='text-center  w-[10rem] px-2 '>{userInfo.name}</h2>
            <p className='text-[13px] ml-[-8px]'>{userInfo.email}</p>
          </div>
          <div className='ml-[-28px] flex pt-7 w-[150px]'>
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
      <div className=' mt-[-615px] ml-[57%] bg-black p-[45px] rounded-3xl mr-[150px] text-white'>
        <h2 className='font-bold'>Team</h2>
        {
        member &&  member.lenght > 0 ? member.map((item,index)=>{
            return <Member profile={item.profile} name={item.name} role={item.role}/>
          })
          : <InviteMember />

        }

        {/* <Member profile='' name='Pradip Pariyar' role='System Analyst'/>
        <Member profile='' name='Anoj Budathoki' role='Project Manager'/>

        <Member profile='' name='Anjeel Chaudhary' role='Backend Developer'/>
        <Member profile='' name='Shristi Ghimire' role='Frontend Developer'/> */}

      </div>
      <div className='ml-[57%] bg-black mt-[10px] mr-[150px] rounded-3xl p-10 pt-8 pb-10'>
      <div className='flex pt-[15px]'>
            <div className='bg-[#222] h-[30px] w-[30px] rounded-[50%] overflow-hidden'>
            <img src='users.png' className='object-cover h-[40px] w-[40px]  '/>
          </div>
           <div className='pl-4'>
            <h3 className='text-white text-[15px]'>Name</h3>
            <p className='text-[#7b7b7b] text-[12px]'>supervisor</p>
          </div>
          <Link to={(PageRoutes.SUPERVISOR)}>
          <button className='text-white px-5 py-2 ml-[190px] mt-[-3px] bg-blue-500 rounded-3xl'>Profile</button>
          </Link>
        </div>
          <div className='text-white mt-[30px] flex'>
            <h3>Meeting Time :</h3>
            <input {...props} type='text' value="" className='py-1 ml-[10px] rounded-xl text-white' onChange={changeTime}/>
          </div>
      </div>
    
    </>
}
export default StudentDash