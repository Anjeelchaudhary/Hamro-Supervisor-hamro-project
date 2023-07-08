
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { PageRoutes } from './enum/routes.enum'
import Login from './pages/login/Login'
import Layout from './components/Layout'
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


const App = () => {
   return <>

      <Routes> 
           
           <Route path={PageRoutes.LOGIN} element={<Login/>}/>
           <Route path={PageRoutes.FORGET} element={<ForgetPwd/>}/>
           <Route path={PageRoutes.REGISTER} element={<Register/>}/>
           <Route path="" element={
           <ProtectedRoute><Layout/></ProtectedRoute>}>
           </Route>
           <Route path={PageRoutes.SUPERVISOR} element={<Supervisor/>}/>
           <Route path={PageRoutes.ADMIN} element={<Admin/>}/>


            <Route path='/invite' element={<Invite/>}/>
           <Route path='/student' element={<StudentLayout/>}>
           <Route path={PageRoutes.HOME} element={<StudentDash/>}/>
           <Route path={PageRoutes.PROJECT} element={<Project/>}/>
           <Route path={PageRoutes.NOTIFICATION} element={<Notification/>}/>
           <Route path={PageRoutes.FREETIME} element={<FreeTime/>}/>
           <Route path={PageRoutes.INFO} element={<Info/>}/>
           </Route>

           

      </Routes>

      <Toaster position='top-center' reverseOrder={false} />

   </>
}

export default App
