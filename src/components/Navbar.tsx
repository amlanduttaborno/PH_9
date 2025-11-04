import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

const Navbar: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className="gn-navbar">
      <div className="gn-brand">
        <Link to="/" className="gn-brand">GreenNest</Link>
      </div>

      <nav className="gn-navlinks">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/profile">My Profile</Link>

        {user ? (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <img src={user.photoURL || 'https://i.postimg.cc/2j2d1w7y/spider-plant.png'} alt="avatar" style={{ width: 36, height: 36, borderRadius: '50%' }} />
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>{user.displayName}</span>
              <button className="btn ghost" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/login" className="btn ghost">Login</Link>
            <Link to="/signup" className="btn">Register</Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
