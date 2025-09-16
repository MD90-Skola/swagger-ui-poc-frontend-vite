import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function RegisterPage(){
    const { register } = useAuth()
    const nav = useNavigate()
    const [u,setU] = useState(''), [p,setP] = useState(''), [msg,setMsg] = useState('')
    async function submit(e){ e.preventDefault(); setMsg(''); try{ await register(u,p); setMsg('Konto skapat! Logga in.'); nav('/login') }catch(e){ setMsg('Användarnamnet finns redan?') } }
    return (
        <div className="container">
            <form className="card" onSubmit={submit}>
                <h2>Register</h2>
                <label>Username</label><input value={u} onChange={e=>setU(e.target.value)} />
                <label>Password</label><input type="password" value={p} onChange={e=>setP(e.target.value)} />
                {msg && <div className="muted">{msg}</div>}
                <div className="row">
                    <button>Create</button>
                    <Link to="/login"><button type="button" className="ghost">Back to login</button></Link>
                </div>
            </form>
        </div>
    )
}
