import React, { useEffect, useState } from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Keep your original slider exactly as it was */}
      <ImageSlider />
      
      {/* Add the new category sections below */}
      <div className="category-sections">
        {/* Men's Clothing */}
        <div className="category-card">
          <div className="category-image">
            <img src="https://images.unsplash.com/photo-1551232864-3f0890e580d9" alt="Men's Clothing" />
          </div>
          <div className="category-content">
            <h2>MEN'S CLOTHING</h2>
            <p>Discover the latest trends in men's fashion. From casual wear to formal attire, we have everything you need.</p>
            <button className="shop-button">SHOP NOW</button>
          </div>
        </div>
        
        {/* Women's Clothing */}
        <div className="category-card reverse">
          <div className="category-image">
            <img src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f" alt="Women's Clothing" />
          </div>
          <div className="category-content">
            <h2>WOMEN'S CLOTHING</h2>
            <p>Explore our exquisite collection of women's apparel. Perfect for every occasion and style preference.</p>
            <button className="shop-button">SHOP NOW</button>
          </div>
        </div>
        
        {/* Electronics */}
        <div className="category-card">
          <div className="category-image">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475" alt="Electronics" />
          </div>
          <div className="category-content">
            <h2>ELECTRONICS</h2>
            <p>Cutting-edge technology and gadgets for your home and office. Stay ahead with our premium electronics.</p>
            <button className="shop-button">SHOP NOW</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Your original ImageSlider component exactly as you had it
const ImageSlider = () => {
  const [current, setCurrent] = useState(0);
  const images = [
    "https://m.media-amazon.com/images/G/31/img20/Wireless/ElectronicsStore/GW/New/1242x450.jpg",
    "https://pbs.twimg.com/media/FUzMU86aQAABLX3.jpg",
    "https://pbs.twimg.com/media/FATHPeuVQAEuL6y.jpg"
  ];
  const length = images.length;

  const nextSlide = () => {
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <div className="slider-container">
      <div className="slider">
        <button className="arrow left" onClick={prevSlide}>
          &#10094;
        </button>
        <button className="arrow right" onClick={nextSlide}>
          &#10095;
        </button>
        {images.map((img, index) => (
          <div key={index} className={`slide ${index === current ? 'active' : ''}`}>
            {index === current && <img src={img} alt={`Slide ${index + 1}`} className="image" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;