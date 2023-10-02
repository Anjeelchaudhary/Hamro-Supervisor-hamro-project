import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import StudentProfile from '../../components/StudentProfile'
import StudentNav from '../../components/StudentNav'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'
import SupervisorNav from '../../components/SupervisorNav'

const Supervisor = () => {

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
          <SupervisorNav onClick={handleLogOut} />
        </div>
        <div className='md:w-full'>
          <StudentProfile />
          <div className=''>
            {/* <StudentDash/> */}
            <Outlet />
          </div>
        </div>
      </div>
    </section>

  </>
}

export default Supervisor