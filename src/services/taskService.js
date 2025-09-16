
import { api } from './api'
export const taskService = {
    search: (q='') => api(`/api/tasks?q=${encodeURIComponent(q)}`),
    create: (t) => api('/api/tasks',{method:'POST',body:JSON.stringify(t)}),
    approve: (id) => api(`/api/tasks/${id}/approve`,{method:'POST'}),
    cancel:  (id) => api(`/api/tasks/${id}/cancel`,{method:'POST'}),
    remove:  (id) => api(`/api/tasks/${id}`,{method:'DELETE'}),
}
