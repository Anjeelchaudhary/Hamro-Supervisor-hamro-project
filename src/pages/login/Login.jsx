
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import Input from '../../components/Input'
import { React, useEffect, useState } from 'react'
import { PageRoutes } from '../../enum/routes.enum'
import { apiClient, login } from '../../api'
import { toast } from 'react-hot-toast'
import useAuth from '../../hooks/useAuth'

const Login = () => {
   const { user, setUser, setAccessToken, setIsAuthenticated } = useAuth();
   const navigate = useNavigate()
   const [isSubmit, setIsSubmit] = useState(false)
   const currentPath = window.location.pathname
   const [userInput, setUserInput] = useState({
      username: '',
      password: ''
   })

   const [errors, setErrors] = useState({})

   const changeInput = (e) => {
      const name = e.target.name
      const value = e.target.value

      // console.log(name, value)
      setUserInput({ ...userInput, [name]: value })

   }

   const userLogin = async () => {

      try {
         const res = login(userInput)
         sessionStorage.setItem("token", "value")
         setIsAuthenticated(true)
         toast.success('login success')
         navigate(PageRoutes.HOME)
      } catch (error) {
         toast.error('login failed')
      }
   }


   // useEffect(()=> {
   //    if(isSubmit &&  Object.keys(errors).length == 0) {
   //       userLogin()
   //    }else {
   //       setIsSubmit(false)
   //    }
   // },[errors])

   const submitHandle = async (e) => {
      e.preventDefault()
      setErrors(validate(userInput))
      setIsSubmit(true)

      if (Object.keys(errors).length == 0) {
         // userRegister()
         console.log('register user')

         const data = {
            password: userInput.password,
            email: userInput.username
         }
         try {
            console.log('login data', data)
            const res = await apiClient.post('/user/login', data)
            console.log(res)

            const { message, token, user } = res.data
            localStorage.setItem("token", token)
            setAccessToken(token)
            setUser(user)
            console.log('setting user', user)
            setIsAuthenticated(true)
            toast.success(message)
            if (user.role == "Admin") {
               navigate(PageRoutes.ADMIN);
            } else if (user.role == "Supervisor") {
               navigate(PageRoutes.SUPERVISOR);
            } else {
               navigate(PageRoutes.HOME);
            }

         } catch (error) {
            console.log(error)
            // error?.response?.data?.message  ? toast.error(message) :
            toast.error("Login failed")

         }
      }
   }

   const validate = (values) => {
      let error = {}
      const emailVal = /^[A-Z0-9._%+-]+@[gmail]+\.[A-Z]{3}$/i;
      if (values.username == "") {
         error.username = "username is required!"
      }
      else if (!emailVal.test(values.username)) {
         error.username = "username is not valid!"
      }
      if (values.password == "") {
         error.password = "password is required!"
      }
      return error
   }

   return <>

      <section className='w-full h-[100vh] mx-auto flex justify-center items-center'>
         <img src='img.webp' alt='/' className='object-fill w-full h-[100vh] absolute -z-10' />

         <form onSubmit={submitHandle} className='rounded-2xl h-[550px] w-[350px] bg-blue-800 bg-opacity-30 flex justify-center items-center '>

            <div className='z-10 px-auto'>
               <div className='h-[150px] w-[160px] ml-[81px] mt-[-124px]'>
                  <div className=' h-[100px] w-[100px] ml-4 rounded-[50%] overflow-hidden'>
                     <img src='hamro.png' className='object-cover' />
                  </div>
                  <h1 className='text-white py-2 font-bold font-sans'><span className='text-2xl text-green-600'>H</span>amro<span className='text-2xl text-green-600'> S</span>upervisor</h1>
               </div>
               <div>
                  <div className='flex justify-between bg-[#222] rounded-2xl h-[40px]'>
                     <Link to={PageRoutes.LOGIN}>
                        <Button className={currentPath == '/' ? 'bg-green-400 text-black px-[30px]' : 'text-white px-[30px]'} label='LogIn' />
                     </Link>
                     <Link to={PageRoutes.REGISTER}>
                        <Button className={currentPath == '/register' ? 'bg-green-400 text-black px-[30px]' : 'text-white px-[30px]'} label='Register' />
                     </Link>
                  </div>
                  <div className='mt-[50px]'>
                     <Input label={errors.username} autoComplete='off' type='text' name='username' value={userInput.username} onChange={changeInput} placeholder={'username or email'} className={'my-1 text-white'} />
                     <Input label={errors.password} autoComplete='off' type='password' name='password' value={userInput.password} onChange={changeInput} placeholder='password' className={'my-2 text-white'} />
                     <Link to={PageRoutes.FORGET}>
                        <div className='text-white ml-[150px] text-[13px] font-bold mt-[-20px]'>
                           Forget Password?
                        </div>
                     </Link>
                     <Button label='login' type='submit' className={'bg-green-400 mt-[20px] px-[127px]'} />
                  </div>
               </div>
            </div>
         </form>
      </section>

   </>
}

export default Login
