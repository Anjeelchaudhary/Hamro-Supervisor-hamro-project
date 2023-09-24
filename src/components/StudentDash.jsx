import { Link } from "react-router-dom"
import { PageRoutes } from "../enum/routes.enum"
import useAuth from "../hooks/useAuth"
import InviteMember from "./InviteMember"
import Member from "./Member"
import { useEffect, useState } from "react"
import { AiOutlineSend } from 'react-icons/ai'

const StudentDash = ({ onChange, ...props }) => {
  const { user, isAuthenticated, team, member } = useAuth()
  const [userInfo, setUserInfo] = useState({
    name: '', profile: '', email: ''
  })

  useEffect(() => {
    isAuthenticated && setUserInfo(user)
    console.log('user is changing', user)
  }, [user, isAuthenticated])
  console.log(user, isAuthenticated)
  const changeTime = () => {

  }

  return <>

    <div className="flex h-screen p-3 space-x-2">
      <div className='overflow-scroll scrollbar-none text-white rounded-2xl border-zinc-400 border shadow-xl'>
        <div className='flex space-x-14 shadow-md py-2'>
          <div className="flex items-center pl-2 space-x-5">
            <div className=' h-[30px] w-[30px] rounded-[50%]'>
              <img src={userInfo.profile} className='object-cover h-[40px] w-[40px]  ' />
            </div>

            <div className="flex flex-col justify-center items-center text-green-800">
              {/* userinfo.name */}
              <h2 className='text-center '>team name</h2>
              {/* userinfo.email */}
              <p className='text-[13px]'>email</p>
            </div>
          </div>
          <div className=' flex items-center'>
            <div className='flex items-center justify-center h-[28px] w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
              <img src='audio.png' className='object-cover h-[20px] w-[20px]  ' />
            </div>
            <div className='flex items-center justify-center h-[28px] w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
              <img src='video.png' className='object-cover h-[20px] w-[20px]  ' />
            </div>
            <div className='flex items-center justify-center h-[28px] w-[30px] rounded-[50%] overflow-hidden text-gray-600 m-[10px] hover:cursor-pointer'>
              <img src='dots.png' className='object-cover h-[20px] w-[20px]  ' />
            </div>
          </div>
        </div>
        <div className="h-[385px] text-black">
          message
        </div>
        <form>
          <div className="flex w-full bg-zinc-300 items-center">
            <input type="text" placeholder="text" className="bg-zinc-300 w-full py-2 rounded-[2%] focus:outline-none text-black px-3" />
            <AiOutlineSend size={30} className="text-blue-600 cursor-pointer" />
          </div>
        </form>
      </div>
      <div>
        <div className='rounded-xl border-zinc-400 border shadow-xl p-[45px] text-blue-700'>
          <h2 className='font-bold'>Team</h2>
          {
            member && member.lenght > 0 ? member.map((item, index) => {
              return <Member profile={item.profile} name={item.name} role={item.role} />
            })
              : <InviteMember />

          }

          {/* <Member profile='' name='Pradip Pariyar' role='System Analyst'/>
        <Member profile='' name='Anoj Budathoki' role='Project Manager'/>

        <Member profile='' name='Anjeel Chaudhary' role='Backend Developer'/>
        <Member profile='' name='Shristi Ghimire' role='Frontend Developer'/> */}

        </div>
        <div className='rounded-xl p-[45px] border-zinc-400 border shadow-xl mt-3'>
          <div className='flex pt-[15px] justify-between'>
            <div className="flex">
              <div className='bg-[#222] h-[30px] w-[30px] rounded-[50%] overflow-hidden items-center mt-3'>
                <img src='users.png' className='object-cover h-[40px] w-[40px]  ' />
              </div>
              <div className='pl-4'>
                <h3 className='text-green-800 text-[17px] font-semibold'>Name</h3>
                <p className='text-[#7b7b7b] text-[14px] font-medium'>supervisor</p>
              </div>
            </div>
            <Link to={(PageRoutes.SUPERVISOR_PROFILE)}>
              <button className='text-white px-5 py-2 bg-blue-800 rounded-3xl'>Profile</button>
            </Link>
          </div>
          <div className='mt-[30px] flex'>
            <h3>Meeting Time :</h3>
            <input {...props} type='text' value="" className='py-1 ml-[10px] rounded-xl text-white' onChange={changeTime} />
          </div>
        </div>
      </div>

    </div>

  </>
}
export default StudentDash