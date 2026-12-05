import axios from "axios"
const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://hamro-supervisor-hamro-project.onrender.com'
const AUTH_REQUEST_TIMEOUT_MS = 90000
const authToken = sessionStorage.getItem('token') || localStorage.getItem("token")

let headers = {
    "Content-Type": "application/json"
}

if (authToken) {
    headers["Authorization"] = `Bearer ${authToken}`
}

export const apiClient = axios.create({
    baseURL: `${baseURL}`,
    headers: { ...headers }
})

export const register = async (data) => {
    const response = await apiClient.post('/register', data, { timeout: AUTH_REQUEST_TIMEOUT_MS })
    return response
}

export const login = async (data) => {
    const response = await apiClient.post('/user/login', data, { timeout: AUTH_REQUEST_TIMEOUT_MS })
    return response
}

export const getAuthErrorMessage = (error, fallback) => {
    if (error?.code === 'ECONNABORTED' || error?.code === 'ETIMEDOUT') {
        return 'The request timed out. Please check your connection and try again.'
    }
    if (error?.response?.data?.message) {
        return error.response.data.message
    }
    if (error?.request) {
        return 'Unable to reach the server. Please check your connection and try again.'
    }
    return fallback
}

export const roll = async (data) => {
    const response = await apiClient.post('/roll', data)
    return response
}

export const get_freetime = async () => {
    const response = await apiClient.get('/schedule/getSchedule')
    return response
}

export const team_register = async (data) => {
    const response = await apiClient.post('/team/register', data)
    return response
}

export const project_register = async (data) => {
    const response = await apiClient.post('/project/create', data)
    return response
}

export const get_project = async () => {
    const response = await apiClient.get('/user/getTeam')
    return response
}

export const get_team = async () => {
    const response = await apiClient.get('/student/getSchedule')
    return response
}



