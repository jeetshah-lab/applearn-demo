import React from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Features from './pages/Features'
import Scenarios from './pages/Scenarios'
import Analytics from './pages/Analytics'
import About from './pages/About'
import Privacy from './pages/Privacy'
import DemoFlow from './pages/DemoFlow'

export default function App(){
  return (
    <div>
      <nav className="nav">
        <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',height:64}}>
          <Link to="/" style={{display:'flex',alignItems:'center',gap:10}}>
            <div style={{height:36,width:36,background:'#14b8a6',borderRadius:12,color:'white',display:'grid',placeItems:'center',fontWeight:700}}>A</div>
            <strong>AppLearn</strong>
          </Link>
          <div style={{display:'flex',alignItems:'center'}}>
            <NavLink to="/features">Features</NavLink>
            <NavLink to="/scenarios">Scenarios</NavLink>
            <NavLink to="/analytics">Analytics</NavLink>
            <NavLink to="/about">Founders</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
          </div>
          <div style={{display:'flex',gap:8}}>
            <Link className="btn" to="/demo">Get a demo</Link>
            <Link className="btn primary" to="/demo">Try a scenario</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/features" element={<Features/>} />
          <Route path="/scenarios" element={<Scenarios/>} />
          <Route path="/analytics" element={<Analytics/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/privacy" element={<Privacy/>} />
          <Route path="/demo" element={<DemoFlow/>} />
        </Routes>
      </div>
    </div>
  )
}
