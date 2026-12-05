
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../../components/Button'
import Input from '../../components/Input'
import React, { useState } from 'react'
import { PageRoutes } from '../../enum/routes.enum'
import AuthPage from '../../components/AuthPage'
import { getAuthErrorMessage, login } from '../../api'
import { toast } from 'react-hot-toast'
import useAuth from '../../hooks/useAuth'
import { useMutation } from '@tanstack/react-query'
import { getInvitationReturnTo } from '../../utils/invitation'

const Login = () => {
   const { signin } = useAuth();
   const navigate = useNavigate()
   const [searchParams] = useSearchParams()
   const [userInput, setUserInput] = useState({
      username: '',
      password: ''
   })

   const [errors, setErrors] = useState({})

   const changeInput = (e) => {
      const name = e.target.name
      const value = e.target.value

      // console.log(name, value)
      setUserInput((previous) => ({ ...previous, [name]: value }))
      setErrors((previous) => {
         const nextErrors = { ...previous }
         delete nextErrors[name]
         return nextErrors
      })

   }

   const { isLoading, mutate } = useMutation(['login-student'], login, {
      onSuccess: (res) => {
         try {
            const { message, token, user } = res?.data ?? {}
            const returnTo = getInvitationReturnTo(searchParams.get('returnTo'))
            signin(token, user, () => {
               if (returnTo) {
                  navigate(returnTo, { replace: true })
               } else if (user.roles === "Admin") {
                  navigate(PageRoutes.ADMIN);
               } else if (user.roles === "Supervisor") {
                  navigate(PageRoutes.SUPERVISOR);
               } else {
                  navigate(PageRoutes.STUDENT);
               }
            })
            toast.success(message || "Signed in successfully")
         } catch (error) {
            console.error('Unable to complete sign-in', error)
            toast.error('Unable to complete sign-in. Please try again.')
         }
      },
      onError: (error) => {
         console.error('Login failed', error)
         toast.error(getAuthErrorMessage(error, "Login failed"))
      }
   })

   const submitHandle = async (e) => {
      e.preventDefault()
      if (isLoading) return
      const validationErrors = validate(userInput)
      setErrors(validationErrors)

      if (Object.keys(validationErrors).length === 0) {
         const data = {
            password: userInput.password,
            email: userInput.username.trim()
         }

         mutate(data)

      }
   }

   const validate = (values) => {
      let error = {}
      const emailVal = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const email = values.username.trim()
      if (!email) {
         error.username = "username is required!"
      }
      else if (!emailVal.test(email)) {
         error.username = "username is not valid!"
      }
      if (values.password.length === 0) {
         error.password = "password is required!"
      }
      return error
   }

   return (
      <AuthPage title="Welcome back" description="Sign in to continue to your workspace.">
         <form onSubmit={submitHandle} className="space-y-4">
            <Input
               label={errors.username}
               autoComplete="username"
               type="email"
               name="username"
               value={userInput.username}
               onChange={changeInput}
               placeholder="Email address"
            />
            <Input
               label={errors.password}
               autoComplete="current-password"
               type="password"
               name="password"
               value={userInput.password}
               onChange={changeInput}
               placeholder="Password"
            />
            <div className="flex justify-end">
               <Link to={PageRoutes.FORGET} className="text-sm font-medium text-cyan-300 hover:text-cyan-200">
                  Forgot password?
               </Link>
            </div>
            <Button
               label="Sign in"
               isLoading={isLoading}
               type="submit"
               className="mt-2 w-full bg-cyan-300 px-4 text-slate-950 transition hover:bg-cyan-200"
            />
            {isLoading && (
               <p role="status" className="text-center text-sm text-slate-300">
                  Signing in. The server may take up to 90 seconds to respond.
               </p>
            )}
         </form>
      </AuthPage>
   )
}

export default Login
