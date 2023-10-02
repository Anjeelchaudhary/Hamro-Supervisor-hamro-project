import axios from "axios"
const baseURL = 'https://hamro-supervisor-backend.onrender.com'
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
    const response = await apiClient.post('/register', data)
    return response
}

export const login = async (data) => {
    const response = await apiClient.post('/user/login', data)
    return response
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





