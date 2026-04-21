import React, { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: 'var(--header-height)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 5%',
      zIndex: 1000,
      background: scrolled ? 'var(--glass-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
        {/* Mimicking the logo uploaded by the user with the bridge shape above */}
        <div style={{
          width: '40px',
          height: '25px',
          backgroundColor: 'var(--accent-red)',
          maskImage: 'radial-gradient(ellipse at bottom, transparent 40%, black 41%)',
          WebkitMaskImage: 'radial-gradient(ellipse at bottom, transparent 40%, black 41%)',
          marginBottom: '2px'
        }}></div>
        <div>
          <span className="title-script" style={{ fontSize: '2rem', marginRight: '5px', color: 'var(--primary-purple)' }}>Rich</span>
          <span className="title-serif" style={{ fontSize: '1.2rem', color: 'var(--accent-red)', fontWeight: '600' }}>Colors</span>
        </div>
      </div>

      <nav>
        <ul style={{ display: 'flex', gap: '30px', listStyle: 'none', margin: 0, padding: 0 }}>
          <li><a href="#home" style={{ fontWeight: 500, color: 'var(--text-main)' }}>Home</a></li>
          <li><a href="#about" style={{ fontWeight: 500, color: 'var(--text-main)' }}>Meet Rich</a></li>
          <li><a href="#contact" style={{ fontWeight: 500, color: 'var(--text-main)' }}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
