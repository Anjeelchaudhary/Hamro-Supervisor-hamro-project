import React from 'react'
import useAuth from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'
import { PageRoutes } from '../enum/routes.enum'

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, user } = useAuth()
    if (!isAuthenticated) {
        return <Navigate to={PageRoutes.LOGIN} replace />
    }
    if (allowedRoles && !allowedRoles.includes(user.roles)) {
        const home = user.roles === 'Admin'
            ? PageRoutes.ADMIN
            : user.roles === 'Supervisor'
                ? PageRoutes.SUPERVISOR
                : user.roles === 'Student'
                    ? PageRoutes.HOME
                    : PageRoutes.LOGIN
        return <Navigate to={home} replace />
    }
    return children
}

export default ProtectedRoute
