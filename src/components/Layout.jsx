import { Outlet, Link } from 'react-router-dom'
export default function Layout(){
    return (
        <div>
            <nav style={{padding:10, borderBottom:'1px solid #eee'}}>
                <Link to="/">Home</Link> | <Link to="/login">Login</Link>
            </nav>
            <main style={{padding:20}}>
                <Outlet />
            </main>
        </div>
    )
}
