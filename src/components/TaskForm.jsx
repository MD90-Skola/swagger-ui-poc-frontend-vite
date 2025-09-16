import { useState } from 'react'
import { taskService } from '../services/taskService.js'

export default function TaskForm({ onCreated }){
    const [title,setTitle]=useState(''),[description,setDesc]=useState(''),[due,setDue]=useState(''),[assignee,setAss]=useState('')
    async function submit(e){ e.preventDefault()
        if(!title.trim()) return
        await taskService.create({ title, description, assignee: assignee||null, dueDate: due||null })
        setTitle(''); setDesc(''); setAss(''); setDue(''); onCreated?.()
    }
    return (
        <form className="card" onSubmit={submit}>
            <h3>Add New Task</h3>
            <label>Title</label><input value={title} onChange={e=>setTitle(e.target.value)} required />
            <label>Description</label><textarea rows={3} value={description} onChange={e=>setDesc(e.target.value)} />
            <div className="row">
                <div className="col"><label>Due Date</label><input type="datetime-local" value={due} onChange={e=>setDue(e.target.value)} /></div>
                <div className="col"><label>Assign to</label><input value={assignee} onChange={e=>setAss(e.target.value)} placeholder="optional username" /></div>
            </div>
            <button>+ Add Task</button>
        </form>
    )
}
