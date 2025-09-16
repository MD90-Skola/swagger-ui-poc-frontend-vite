import TaskForm from '../components/TaskForm.jsx'
import TaskList from '../components/TaskList.jsx'

export default function TasksPage(){
    return (
        <>
            <TaskForm onCreated={() => { /* TaskList laddar via egen load-knapp */ }} />
            <TaskList />
        </>
    )
}
