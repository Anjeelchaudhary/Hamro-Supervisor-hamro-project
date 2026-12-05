import React, { createContext, useState } from 'react'
import { apiClient, get_project } from '../api'
import { useQuery } from '@tanstack/react-query'
export const AuthContext = createContext(null)

const emptyUser = { name: '', email: '', roles: '', id: '', profile: '' }

const getStoredUser = () => {
    const storedUser = sessionStorage.getItem('user') || localStorage.getItem('user')
    if (!storedUser) {
        return emptyUser
    }

    try {
        const parsedUser = JSON.parse(storedUser)
        if (parsedUser && typeof parsedUser === 'object' && typeof parsedUser.roles === 'string') {
            return { ...emptyUser, ...parsedUser }
        }
        console.error('Stored user profile is invalid')
    } catch (error) {
        console.error('Unable to read stored user profile', error)
        sessionStorage.removeItem('user')
        localStorage.removeItem('user')
    }
    return emptyUser
}

const AuthProvider = ({ children }) => {

    const isTokenPresent = sessionStorage.getItem('token') || localStorage.getItem('token')
    const [user, setUser] = useState(getStoredUser)
    const [isAuthenticated, setIsAuthenticated] = useState(Boolean(isTokenPresent && user.roles))
    const [accessToken, setAccessToken] = useState(isTokenPresent && user.roles ? isTokenPresent : null)
    const [team, setTeam] = useState(null)
    const [project, setProject] = useState(null)
    const [members, setMembers] = useState([])
    // console.log(accessToken,isAuthenticated)
    // console.log('user',user)
    // console.log('useeffect ran===')

    const getProject = useQuery(['get-project'], get_project, {
        onSuccess: response => {
            // console.log('===res===', response.data)
            const { team = null, project } = response.data ?? {}
            const projects = Array.isArray(project) ? project : project ? [project] : []
            setMembers(Array.isArray(team?.members) ? team.members : [])
            setProject(projects.length ? projects : null)
            setTeam(team)

        },
        onError: error => {
            console.error('Unable to load project data', error)
        },
        enabled: isAuthenticated && ['Student', 'Supervisor'].includes(user.roles)
    })

    const signin = (accessToken, user, callback = () => {}) => {
        if (
            typeof accessToken !== 'string' ||
            !accessToken.trim() ||
            !user ||
            typeof user !== 'object' ||
            typeof user.roles !== 'string' ||
            !user.roles.trim()
        ) {
            throw new Error('The server returned an invalid authentication response')
        }

        const serializedUser = JSON.stringify(user)
        sessionStorage.setItem('token', accessToken)
        localStorage.setItem('token', accessToken)
        sessionStorage.setItem('user', serializedUser)
        localStorage.setItem('user', serializedUser)
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`
        setIsAuthenticated(true)
        setAccessToken(accessToken)
        setUser(user)
        callback()
    }

    const signout = () => {
        sessionStorage.removeItem('token')
        localStorage.removeItem('token')
        sessionStorage.removeItem('user')
        localStorage.removeItem('user')
        delete apiClient.defaults.headers.common.Authorization
        setIsAuthenticated(false)
        setAccessToken(null)
        setUser(emptyUser)
        setTeam(null)
        setProject(null)
        setMembers([])
    }

    const value = {
        isAuthenticated, accessToken, user, setIsAuthenticated, setAccessToken, setUser, team, project, getProject, members, signin, signout
    }
    return <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
}

export default AuthProvider
