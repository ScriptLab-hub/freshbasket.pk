import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ adminOnly = false }) => {
    const { user, isAdmin, loading } = useAuth()
    const location = useLocation()

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    if (adminOnly && !isAdmin) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default ProtectedRoute
