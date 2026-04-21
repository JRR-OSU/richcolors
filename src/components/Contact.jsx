import React, { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app this would post to an endpoint. For now, trigger mailto.
    const mailtoLink = `mailto:rich@richcolors.biz?subject=Painting Estimate Request from ${encodeURIComponent(formState.name)}&body=${encodeURIComponent(formState.message + '\n\nReturn Email: ' + formState.email)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="section" style={{ padding: '80px 20px 120px' }}>
       <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 className="title-serif" style={{ fontSize: '2.5rem', color: 'var(--primary-purple)', marginBottom: '10px' }}>Get in Touch</h2>
          <div style={{ height: '3px', width: '60px', background: 'var(--accent-red)', margin: '0 auto' }}></div>
          <p style={{ color: 'var(--text-muted)', marginTop: '20px', fontSize: '1.1rem' }}>
            Ready to transform your home? Contact Rich today.
          </p>
        </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
        
        <div className="glass-panel" style={{ padding: '30px 40px', textAlign: 'center', maxWidth: '600px', width: '100%' }}>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '10px' }}>
            <strong style={{ color: 'var(--primary-purple)' }}>Phone:</strong> 614-361-6223
          </p>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '15px' }}>
            <strong style={{ color: 'var(--primary-purple)' }}>Email:</strong> rich@richcolors.biz
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
            P.O.BOX 838<br/>
            Worthington, Ohio 43085
          </p>
        </div>

        <form 
          className="glass-panel" 
          onSubmit={handleSubmit}
          style={{
            maxWidth: '600px',
            width: '100%',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="name" style={{ color: 'var(--text-muted)' }}>Name</label>
            <input 
              id="name"
              type="text" 
              required
              value={formState.name}
              onChange={(e) => setFormState({...formState, name: e.target.value})}
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="email" style={{ color: 'var(--text-muted)' }}>Email</label>
            <input 
              id="email"
              type="email" 
              required
              value={formState.email}
              onChange={(e) => setFormState({...formState, email: e.target.value})}
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="message" style={{ color: 'var(--text-muted)' }}>Message</label>
            <textarea 
              id="message"
              required
              rows="5"
              value={formState.message}
              onChange={(e) => setFormState({...formState, message: e.target.value})}
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '1rem',
                outline: 'none',
                resize: 'vertical',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
            />
          </div>

          <button 
            type="submit" 
            style={{ 
              marginTop: '10px',
              padding: '15px',
              fontSize: '1.1rem',
              backgroundImage: 'linear-gradient(to right, var(--primary-purple), var(--accent-red))',
              border: 'none'
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
