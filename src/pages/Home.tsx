import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

type Plant = {
  plantId: number
  plantName: string
  price: number
  rating: number
  image: string
}

const Home: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>([])

  useEffect(() => {
    fetch('/plants.json')
      .then((r) => r.json())
      .then((data) => setPlants(data))
      .catch(console.error)
  }, [])

  const topRated = plants.slice().sort((a, b) => b.rating - a.rating).slice(0, 6)

  return (
    <div style={{ animation: 'fadeIn 0.7s' }}>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Welcome to GreenNest</h1>
            <p>A calm place to discover and care for indoor plants.</p>
            <p style={{ marginTop: 12 }}>Explore curated plants, personalized care tips and book consultations with our experts.</p>
          </div>
          <div className="hero-art">
            <img src="https://i.postimg.cc/Gp2VtM1s/monstera.png" alt="hero plant" />
          </div>
        </div>
      </section>

      <section>
        <h3>Top Rated Indoor Plants</h3>
        <div style={{ marginBottom: 16 }}>
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={18}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              900: { slidesPerView: 3 },
            }}
            style={{ paddingBottom: 32 }}
          >
            {topRated.map((p) => (
              <SwiperSlide key={p.plantId}>
                <div className="plant-card" style={{ cursor: 'pointer' }}>
                  <img src={p.image} alt={p.plantName} />
                  <h4>{p.plantName}</h4>
                  <div className="plant-meta"><div>${p.price}</div><div>⭐{p.rating}</div></div>
                  <div className="card-actions">
                    <Link to={`/plants/${p.plantId}`} className="btn ghost">View Details</Link>
                    <button className="btn">Buy</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section style={{ marginTop: 24, animation: 'fadeIn 1.1s' }}>
        <h3>Plant of the Week</h3>
        {topRated[0] ? (
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <img src={topRated[0].image} alt={topRated[0].plantName} style={{ width: 220, height: 160, objectFit: 'cover', borderRadius: 8 }} />
            <div>
              <h4>{topRated[0].plantName}</h4>
              <p>Rating: {topRated[0].rating} • Price: ${topRated[0].price}</p>
              <Link to={`/plants/${topRated[0].plantId}`}>View Details</Link>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  )
}

export default Home
