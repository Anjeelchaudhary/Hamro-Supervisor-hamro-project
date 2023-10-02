import { Link } from "react-router-dom"
import { PageRoutes } from "../enum/routes.enum"
import useAuth from "../hooks/useAuth"
import InviteMember from "./InviteMember"
import Member from "./Member"
import { useEffect, useState } from "react"
import StudentMsg from "./StudentMsg"
import FriendsActive from "./FriendsActive"

const StudentDash = ({ onChange, ...props }) => {
  const { user, isAuthenticated, team, member } = useAuth()
  const [userInfo, setUserInfo] = useState({
    name: '', profile: '', email: ''
  })
  const [hideMsgDiv, setHideMsgDiv] = useState(false)

  useEffect(() => {
    isAuthenticated && setUserInfo(user)
    // console.log('user is changing', user)
  }, [user, isAuthenticated])
  // console.log(user, isAuthenticated)
  const changeTime = () => {

  }

  return <>

    <div className= "flex md:h-screen p-3 space-x-2">
      <FriendsActive/>
      {/* <StudentMsg userInfo={userInfo} setHideMsgDiv={setHideMsgDiv} hideMsgDiv={hideMsgDiv}/> */}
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
              <div className='bg-[#222] md:h-[30px] md:w-[30px] rounded-[50%] overflow-hidden items-center mt-3'>
                <img src='users.png' className='object-cover md:h-[40px] md:w-[40px]  ' />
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