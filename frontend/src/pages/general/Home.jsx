import "./Home.css"
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'

const Home = () => {

  const [videos, setVideos] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/api/food', { withCredentials: true })
      .then(response => {
        setVideos(response.data.foodItems)
      })
  }, [])
  return (
    <div className="home-page">
      <div className="home-reels">
        {videos.map((video) => (
          <section className="reel-item" key={video.id}>
            <video
              className="reel-video"
              src={video.video}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="reel-overlay">
              <div className="reel-card">
                <p className="reel-description">{video.description}</p>
                <Link to={"/food-partner/" + video.storeUrl} className="reel-button">Order Now</Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default Home