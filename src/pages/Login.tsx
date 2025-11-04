import React, { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, googleSignIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch {
      try {
        const { toast } = await import('react-hot-toast')
        toast.error('Login failed')
      } catch {
        alert('Login failed')
      }
    }
  }

  const handleGoogle = async () => {
    await googleSignIn()
    navigate('/')
  }

  return (
    <div style={{ maxWidth: 420, margin: '0 auto' }}>
      <div className="form-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8 }}>
          <div className="form-field"><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required /></div>
          <div className="form-field"><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required /></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link to="/forgot">Forgot Password?</Link>
            <button className="btn" type="submit">Login</button>
          </div>
        </form>

        <div style={{ marginTop: 12 }}>
          <button className="btn ghost" onClick={handleGoogle}>Sign in with Google</button>
        </div>

        <p style={{ marginTop: 12 }}>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
