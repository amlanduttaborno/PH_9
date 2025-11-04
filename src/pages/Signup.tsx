import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

const Signup: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [photoURL, setPhotoURL] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const validatePassword = (pwd: string) => {
    return /[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && pwd.length >= 6
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validatePassword(password)) {
      try {
        const { toast } = await import('react-hot-toast')
        toast.error('Password must have uppercase, lowercase and be at least 6 characters')
      } catch {
        alert('Password must have uppercase, lowercase and be at least 6 characters')
      }
      return
    }
    await signup(name, email, photoURL, password)
    navigate('/')
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <div className="form-card">
        <h2>Register</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8 }}>
          <div className="form-field"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required /></div>
          <div className="form-field"><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required /></div>
          <div className="form-field"><input value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} placeholder="Photo URL (optional)" /></div>
          <div className="form-row">
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
            <button type="button" onClick={() => setShowPassword((s) => !s)} className="btn ghost">{showPassword ? 'Hide' : 'Show'}</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}><button className="btn" type="submit">Register</button></div>
        </form>

        <p style={{ marginTop: 12 }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
