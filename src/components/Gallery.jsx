import React, { useState, useEffect } from 'react';

const images = [
  {
    src: '/images/german_village.png',
    title: 'Historic Restoration',
    location: 'German Village, Columbus OH'
  },
  {
    src: '/images/new_albany.png',
    title: 'Estate Exteriors',
    location: 'New Albany, OH'
  },
  {
    src: '/images/dublin_ohio.png',
    title: 'Modern Suburban',
    location: 'Dublin, OH'
  }
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      width: '100%',
      overflow: 'hidden',
      background: 'var(--bg-color)'
    }}>
      {images.map((img, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url(${img.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: currentIndex === idx ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
            zIndex: currentIndex === idx ? 1 : 0
          }}
        >
          {/* Overlay gradient for readability */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(13, 10, 17, 0.9) 0%, rgba(13, 10, 17, 0.2) 50%, rgba(13, 10, 17, 0.6) 100%)'
          }} />
          
          <div style={{
            position: 'absolute',
            bottom: '15%',
            left: '5%',
            right: '5%',
            maxWidth: '1200px',
            margin: '0 auto',
            textAlign: 'left'
          }}>
            <h1 className="title-serif animate-fade-in" style={{ fontSize: '3.5rem', marginBottom: '10px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              {img.title}
            </h1>
            <p className="animate-fade-in" style={{ fontSize: '1.5rem', color: 'var(--primary-purple)', fontWeight: 600, animationDelay: '0.2s', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
              {img.location}
            </p>
            <div style={{ marginTop: '30px' }} className="animate-fade-in">
              <a href="#contact">
                <button className="button-red" style={{ padding: '15px 30px', fontSize: '1.2rem', borderRadius: '30px' }}>
                  Request an Estimate
                </button>
              </a>
            </div>
          </div>
        </div>
      ))}
      
      {/* Carousel Controls */}
      <div style={{
        position: 'absolute',
        bottom: '5%',
        left: '0',
        right: '0',
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        zIndex: 10
      }}>
        {images.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            style={{
              width: currentIndex === idx ? '30px' : '10px',
              height: '10px',
              borderRadius: '5px',
              background: currentIndex === idx ? 'var(--accent-red)' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
