import { api } from './api'
export const authService = {
    me: () => api('/auth/me'),
    login: (u,p) => api('/auth/login',{method:'POST',body:JSON.stringify({username:u,password:p})}),
    register: (u,p) => api('/auth/register',{method:'POST',body:JSON.stringify({username:u,password:p})}),
    logout: () => api('/auth/logout',{method:'POST'})
}
