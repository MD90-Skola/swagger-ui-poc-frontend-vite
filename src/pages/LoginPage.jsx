import { useState } from 'react'

export default function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e) {
        e.preventDefault()
        console.log('Login attempt:', { username, password })
        // här kopplar vi sen mot backend
    }

    return (
        <div className="container">
            <form className="card" onSubmit={handleSubmit}>
                <h2>🔑 Login</h2>
                <p className="muted">Enter your credentials to access your account</p>

                <label>Username</label>
                <input
                    type="text"
                    placeholder="user2"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Sign In →</button>
            </form>
        </div>
    )
}
