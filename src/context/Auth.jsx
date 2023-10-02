import React, { createContext, useEffect, useState } from 'react'
import { apiClient, get_project } from '../api'
import { useQuery } from '@tanstack/react-query'
export const AuthContext = createContext(null)
const AuthProvider = ({ children }) => {

    const isTokenPresent = sessionStorage.getItem('token') || localStorage.getItem('token')
    const [isAuthenticated, setIsAuthenticated] = useState(Boolean(isTokenPresent))
    const [accessToken, setAccessToken] = useState(isTokenPresent)
    const [user, setUser] = useState({ name: '', email: '', roles: '', id: '', profile: '' })
    const [team, setTeam] = useState(null)
    const [project, setProject] = useState(null)
    const [members, setMembers] = useState([])
    // console.log(accessToken,isAuthenticated)
    // console.log('user',user)
    // console.log('useeffect ran===')

    const getProject = useQuery(['get-project'], get_project, {
        onSuccess: response => {
            // console.log('===res===', response.data)
            const { team, project } = response.data

            console.log('mem', team.members)
            setMembers(members)

            if (project.length > 0) {
                setProject(project)
            }
            console.log('assigning team ', team)

            setTeam(team)

        },
        onError: error => {
            console.log(error.response.data)
        },
        enabled: isAuthenticated
    })

    const signin = (accessToken, user, callback) => {
        setIsAuthenticated(true)
        setAccessToken(accessToken)
        sessionStorage.setItem('token', accessToken)
        localStorage.setItem('token', accessToken)
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`
        setUser(user)
        callback()
    }

    const value = {
        isAuthenticated, accessToken, user, setIsAuthenticated, setAccessToken, setUser, team, project, getProject, members, signin
    }
    return <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
}

export default AuthProvider
