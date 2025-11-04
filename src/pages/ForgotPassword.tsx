import React, { useState } from 'react'
import { useAuth } from '../contexts/useAuth'

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('')
  const { resetPassword } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (resetPassword) await resetPassword(email)
      try {
        const { toast } = await import('react-hot-toast')
        toast.success('If this email is registered, a password reset link has been sent.')
      } catch {
        alert('If this email is registered, a password reset link has been sent.')
      }
      setEmail('')
    } catch {
      try {
        const { toast } = await import('react-hot-toast')
        toast.error('Failed to send password reset email')
      } catch {
        alert('Failed to send password reset email')
      }
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      <div className="form-card">
        <h2>Forgot Password</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8 }}>
          <div className="form-field"><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required /></div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}><button className="btn" type="submit">Send Reset Link</button></div>
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword
