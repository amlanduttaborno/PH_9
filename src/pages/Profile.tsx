import React, { useState } from 'react'
import { useAuth } from '../contexts/useAuth'

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.displayName || '')
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '')

  const handleUpdate = async () => {
    await updateProfile({ displayName: name, photoURL })
    // use toast if available; fall back to alert
    try {
      const { toast } = await import('react-hot-toast')
      toast.success('Profile updated')
    } catch {
      alert('Profile updated')
    }
  }

  if (!user) return <div>Please login to view your profile.</div>

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h2>My Profile</h2>
      <img src={user.photoURL || 'https://i.postimg.cc/2j2d1w7y/spider-plant.png'} alt="profile" style={{ width: 120, borderRadius: 8 }} />
      <p><strong>Name:</strong> {user.displayName}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <h3>Update Profile</h3>
      <div className="form-card">
        <div className="form-field"><input value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="form-field"><input value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} /></div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}><button className="btn" onClick={handleUpdate}>Update Profile</button></div>
      </div>
    </div>
  )
}

export default Profile
