import React from 'react';
import profilePic from '../assets/profile.jpg';

const Profile = () => {
  return (
    <div className="section" style={{ padding: '120px 20px', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{
        maxWidth: '900px',
        width: '100%',
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 className="title-serif" style={{ fontSize: '2.5rem', color: 'var(--primary-purple)', marginBottom: '10px' }}>Meet Rich</h2>
          <div style={{ height: '3px', width: '60px', background: 'var(--accent-red)', margin: '0 auto' }}></div>
        </div>
        
        <div className="profile-grid">
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '300px',
              aspectRatio: '1/1',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary-purple), var(--accent-red))',
              padding: '4px',
              boxShadow: '0 10px 30px rgba(129, 37, 178, 0.4)'
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                backgroundColor: 'var(--surface-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img 
                  src={profilePic}
                  alt="Meet Rich" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontStyle: 'italic', textAlign: 'center' }}>Rich and his son Jon</p>
          </div>

          <div style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem', marginBottom: '5px' }}>
              Professional Interior and Exterior Designer, Artist
            </h3>
            <p style={{ color: 'var(--accent-red)', fontWeight: 500, marginBottom: '20px' }}>
              Owner, Rich Colors <br/>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>May 1983 – Present | Columbus, Ohio Area</span>
            </p>

            <p style={{ marginBottom: '15px' }}>
              A Capital University graduate, Rich studied art under Professor and Sculptor Gary Ross. Rich has been working as a professional interior and exterior designer in the Central Ohio area for nearly 30 years.
            </p>
            <p>
              He is heavily experienced in painting murals, graphic and logo design, realistic sculpture busts, and two-dimensional reliefs. His artistic background brings unparalleled structural awareness and color theory to every home he paints.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
