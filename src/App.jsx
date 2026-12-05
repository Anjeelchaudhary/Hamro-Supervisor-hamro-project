
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { PageRoutes } from './enum/routes.enum'
import Login from './pages/login/Login'
import ForgetPwd from './pages/forgetPwd/ForgetPwd'
import Register from './pages/register/Register'
import ProtectedRoute from './components/ProtectedRoute'
import { Toaster } from 'react-hot-toast'
import Supervisor from './pages/supervisor/Supervisor'
import StudentDash from './components/StudentDash'
import StudentLayout from './components/StudentLayout'
import Project from './pages/project/Project'
import Notification from './pages/notification/Notification'
import FreeTime from './pages/freetime/FreeTime'
import Info from './pages/info/Info'
import Invite from './pages/invite/Invite'
import Admin from './pages/admin/admin'
import Setting from './pages/setting/Setting'
import SupervisorHome from './components/SupervisorHome'
import SupervisorProfile from './components/SupervisorProfile'
import TeamForm from './pages/project/TeamForm'
import ProjectForm from './pages/project/ProjectForm'


const App = () => {
   return <>

      <Routes>

         <Route path={PageRoutes.LOGIN} element={<Login />} />
         <Route path={PageRoutes.FORGET} element={<ForgetPwd />} />
         <Route path={PageRoutes.REGISTER} element={<Register />} />
         <Route path={PageRoutes.SUPERVISOR} element={<ProtectedRoute allowedRoles={['Supervisor']}><Supervisor /></ProtectedRoute>}>
            <Route index element={<SupervisorHome />} />
         </Route>
         <Route path={PageRoutes.ADMIN} element={<ProtectedRoute allowedRoles={['Admin']}><Admin /></ProtectedRoute>} />


         <Route path='/invite' element={<Invite />} />
         <Route path={PageRoutes.STUDENT} element={<ProtectedRoute allowedRoles={['Student', 'Supervisor']}><StudentLayout /></ProtectedRoute>}>
            <Route index element={<StudentDash />} />
            <Route path={PageRoutes.STUDENT_DASHBOARD} element={<StudentDash />} />
            <Route path={PageRoutes.STUDENT_PROJECT} element={<Project />}>
            <Route path={PageRoutes.TEAM_FORM} element={<TeamForm />}/>
            <Route path={PageRoutes.PROJECT_FORM} element={<ProjectForm />}/>
               <Route path={PageRoutes.INFO} element={<Info />} />
            </Route>
            <Route path={PageRoutes.STUDENT_NOTIFICATION} element={<Notification />} />
            <Route path={PageRoutes.STUDENT_SETTING} element={<Setting />} />
            <Route path={PageRoutes.SUPERVISOR_PROFILE} element={<SupervisorProfile />} />
            <Route path={PageRoutes.STUDENT_FREETIME} element={<FreeTime />} />
         </Route>



      </Routes>

      <Toaster position='top-center' reverseOrder={false} />

   </>
}

export default App
