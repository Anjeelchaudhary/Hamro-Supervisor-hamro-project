import React from 'react'
import Studentprofile from './StudentProfile'
import StudentNav from './StudentNav'
import StudentDash from './StudentDash'
import { Outlet, useNavigate } from 'react-router-dom'
import { PageRoutes } from '../enum/routes.enum'
import useAuth from '../hooks/useAuth'

const StudentLayout = () => {

  const { setUser, setIsAuthenticated, setAccessToken, user } = useAuth()
  const navigate = useNavigate()
  const handleLogOut = async () => {
    // console.log("clear")
    sessionStorage.removeItem('token')
    localStorage.removeItem('token')
    sessionStorage.clear()
    localStorage.clear()
    setUser({
      username: '',
      email: '',
      role: '',
      id: ''

    })
    console.log('user', user)
    setIsAuthenticated(false)
    setAccessToken(null)
    navigate(PageRoutes.LOGIN)

  }

  return <>
    <section className=' md:w-auto overflow-hidden pb-[75px] md:h-[99vh] bg-white'>

      <div className='flex'>
        <div>
          <StudentNav onClick={handleLogOut} />
        </div>
        <div className='md:w-full'>
          <Studentprofile />
          <div className=''>
            {/* <StudentDash/> */}
            <Outlet />
          </div>
        </div>
      </div>
    </section>

  </>
}

export default StudentLayout