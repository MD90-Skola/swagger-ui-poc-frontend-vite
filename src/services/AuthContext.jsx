import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService.js'
const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => { authService.me().then(setUser).catch(()=>setUser(null)).finally(()=>setLoading(false)) }, [])
    const login = (u,p) => authService.login(u,p).then(setUser)
    const register = (u,p) => authService.register(u,p)
    const logout = () => authService.logout().then(()=>setUser(null))

    return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>
}
