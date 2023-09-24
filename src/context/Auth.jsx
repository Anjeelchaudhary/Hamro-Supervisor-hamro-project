import React, { createContext, useEffect, useState } from 'react'
import { apiClient } from '../api'
export const AuthContext = createContext(null)
const AuthProvider = ({ children }) => {

    const isTokenPresent = sessionStorage.getItem('token') || localStorage.getItem('token')
    const [isAuthenticated, setIsAuthenticated] = useState(Boolean(isTokenPresent))
    const [accessToken, setAccessToken] = useState(isTokenPresent)
    const [user, setUser] = useState({name: '', email: '', roles: '', id: '', profile: '' })
    const [team,setTeam] = useState()
    const [project,setProject] = useState({name: '', description: '', id: ''})
    const [members,setMembers] = useState([])
    // console.log(accessToken,isAuthenticated)
    // console.log('user',user)
    // console.log('useeffect ran===')


    const value = {
        isAuthenticated, accessToken, user, setIsAuthenticated, setAccessToken, setUser,team,project,members
    }
  return  <AuthContext.Provider value={value}>
             { children }
          </AuthContext.Provider>
}

export default AuthProvider
