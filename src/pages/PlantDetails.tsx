import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { useParams } from 'react-router-dom'

type Plant = {
  plantId: number
  plantName: string
  description: string
  image: string
  price: number
  availableStock: number
  rating: number
}

const PlantDetails: React.FC = () => {
  const { id } = useParams()
  const [plant, setPlant] = useState<Plant | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    fetch('/plants.json')
      .then((r) => r.json())
      .then((data) => {
        const found = (data as Plant[]).find((p) => String(p.plantId) === String(id))
        setPlant(found || null)
      })
      .catch(console.error)
  }, [id])

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Consultation booked — we will contact you!')
    setName('')
    setEmail('')
  }

  if (!plant) return <div>Loading...</div>

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24 }}>
      <div>
        <img src={plant.image} alt={plant.plantName} style={{ width: '100%', borderRadius: 12, maxHeight: 420, objectFit: 'cover' }} />
        <h2 style={{ marginTop: 12 }}>{plant.plantName}</h2>
        <p style={{ color: 'var(--muted)' }}>{plant.description}</p>
        <p style={{ marginTop: 8 }}><strong>Price:</strong> ${plant.price} &nbsp; <strong>Stock:</strong> {plant.availableStock} &nbsp; <strong>Rating:</strong> {plant.rating}</p>
      </div>

      <aside>
        <div className="form-card">
          <h3>Book Consultation</h3>
          <form onSubmit={handleBook} style={{ display: 'grid', gap: 8 }}>
            <div className="form-field"><label>Name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required /></div>
            <div className="form-field"><label>Email</label><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}><button className="btn" type="submit">Book Now</button></div>
          </form>
        </div>
      </aside>
    </div>
  )
}

export default PlantDetails
