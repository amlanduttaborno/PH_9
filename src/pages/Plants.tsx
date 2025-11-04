import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Plant = {
  plantId: number
  plantName: string
  price: number
  rating: number
  image: string
}

const Plants: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>([])

  useEffect(() => {
    fetch('/plants.json')
      .then((r) => r.json())
      .then((data) => setPlants(data))
      .catch(console.error)
  }, [])

  return (
    <div>
      <h2>All Plants</h2>
      <div className="cards-grid">
        {plants.map((p) => (
          <div key={p.plantId} className="plant-card">
            <img
              src={
                p.image.startsWith('http')
                  ? p.image
                  : `/${p.image.replace(/^\/+/, '')}`
              }
              alt={p.plantName}
              onError={e => {
                (e.target as HTMLImageElement).src = '/vite.svg';
              }}
            />
            <h4>{p.plantName}</h4>
            <div className="plant-meta"><div>${p.price}</div><div>⭐{p.rating}</div></div>
            <div className="card-actions">
              <Link to={`/plants/${p.plantId}`} className="btn ghost">View Details</Link>
              <button className="btn">Buy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Plants
