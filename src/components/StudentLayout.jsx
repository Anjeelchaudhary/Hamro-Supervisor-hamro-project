import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { PageRoutes } from '../enum/routes.enum'
import useAuth from '../hooks/useAuth'
import StudentNav from './StudentNav'
import StudentProfile from './StudentProfile'

const StudentLayout = () => {
  const { signout } = useAuth()
  const navigate = useNavigate()

  const handleLogOut = () => {
    signout()
    navigate(PageRoutes.LOGIN)
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <StudentNav onClick={handleLogOut} />
      <div className="min-w-0 flex-1">
        <StudentProfile onLogout={handleLogOut} />
        <Outlet />
      </div>
    </div>
  )
}

export default StudentLayout
