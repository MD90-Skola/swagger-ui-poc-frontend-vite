import { useEffect, useState } from 'react'
import { taskService } from '../services/taskService.js'
import TaskItem from './TaskItem.jsx'
import SearchBar from './SearchBar.jsx'

export default function TaskList(){
    const [q,setQ] = useState('')
    const [tasks,setTasks] = useState([])

    async function load(){ const page = await taskService.search(q); setTasks(page.content || []) }
    useEffect(()=>{ load() },[])

    async function approve(id){ await taskService.approve(id); load() }
    async function cancel(id){ await taskService.cancel(id); load() }
    async function remove(id){ await taskService.remove(id); load() }

    return (
        <div className="card">
            <div className="row" style={{alignItems:'center'}}>
                <h3 style={{margin:0}}>Tasks</h3>
            </div>

            <SearchBar value={q} onChange={setQ} onSearch={load} />

            <ul className="list">
                {tasks.map(t => (
                    <TaskItem key={t.id} t={t} onApprove={approve} onCancel={cancel} onDelete={remove} />
                ))}
                {tasks.length === 0 && <li className="muted">Inga tasks</li>}
            </ul>
        </div>
    )
}
