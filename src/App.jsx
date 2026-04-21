import React from 'react'
import Header from './components/Header'
import Gallery from './components/Gallery'
import Profile from './components/Profile'
import Contact from './components/Contact'
import './index.css'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <section id="home">
          <Gallery />
        </section>
        
        <section id="about">
          <Profile />
        </section>
        
        <section id="contact">
          <Contact />
        </section>
      </main>
      
      <footer style={{
        textAlign: 'center', 
        padding: '40px 20px', 
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-muted)'
      }}>
        <p>&copy; {new Date().getFullYear()} Rich Colors. All rights reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '10px' }}>P.O.BOX 838 - Worthington Ohio 43085 - 614-361-6223</p>
      </footer>
    </div>
  )
}

export default App
