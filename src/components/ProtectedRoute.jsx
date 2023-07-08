import React, { useEffect } from 'react'
import useAuth from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import { PageRoutes } from '../enum/routes.enum'

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth()
    const navigate = useNavigate()
    useEffect(()=>{
        console.log("authenticated",isAuthenticated)
        if(!isAuthenticated){
            return navigate(PageRoutes.LOGIN,{ replace:true })
        }
    },[isAuthenticated])
    
    if(isAuthenticated){
        return <>{ children }</> 
    }
  return null

}

export default ProtectedRoute
