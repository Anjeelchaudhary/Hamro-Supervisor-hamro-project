import React, { createContext, useEffect, useState } from 'react'
import { apiClient } from '../api'
export const AuthContext = createContext(null)
const AuthProvider = ({ children }) => {

    const isTokenPresent = sessionStorage.getItem('token') || localStorage.getItem('token')
    const [isAuthenticated, setIsAuthenticated] = useState(Boolean(isTokenPresent))
    const [accessToken, setAccessToken] = useState(isTokenPresent)
    const [user, setUser] = useState({name: '', email: '', roles: '', id: '', profile: '' })
    const [team, setTeam] = useState()
    const [project, setProject] = useState({name: '', description: '', id: ''})
    const [members, setMembers] = useState([])
    // console.log(accessToken,isAuthenticated)
    // console.log('user',user)
    // console.log('useeffect ran===')

    const signin = (accessToken,user, callback) => {
        setIsAuthenticated(true)
        setAccessToken(accessToken)
        sessionStorage.setItem('token', accessToken)
        localStorage.setItem('token', accessToken)
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`
        setUser(user)
        callback()
    }

    const value = {
        isAuthenticated, accessToken, user, setIsAuthenticated, setAccessToken, setUser,team,project,members,signin
    }
  return  <AuthContext.Provider value={value}>
             { children }
          </AuthContext.Provider>
}

export default AuthProvider
