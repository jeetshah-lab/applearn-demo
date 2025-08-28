import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <section className="hero">
        <div>
          <h1 style={{fontSize:40, lineHeight:1.1, margin:0}}>Replace worksheets with <span style={{color:'#14b8a6'}}>playable math</span>.</h1>
          <p style={{color:'#475569', fontSize:18, marginTop:12}}>Story‑driven RPG scenarios for Algebra & Geometry. Students practice with purpose. Teachers get real‑time insights.</p>
          <div style={{display:'flex',gap:8, marginTop:16}}>
            <Link className="btn primary" to="/demo">Try a Scenario</Link>
            <Link className="btn" to="/demo">Get a Teacher Demo</Link>
          </div>
          <div style={{display:'flex', gap:12, marginTop:16, color:'#64748b', fontSize:14}}>
            <span className="badge">CCSS‑aligned</span>
            <span className="badge">FERPA/COPPA‑ready</span>
            <span className="badge">Chromebook friendly</span>
          </div>
        </div>
        <div className="card" style={{height:320, display:'grid',placeItems:'center'}}>
          Scenario preview (drop screenshot here)
        </div>
      </section>

      <section className="grid grid-3">
        <div className="card"><h3>🎮 Play → Practice</h3><p>One concept, three scenarios, shared mechanics for fair comparison.</p></div>
        <div className="card"><h3>📊 Teacher Analytics</h3><p>Hint use, error patterns, time‑on‑task, and standards mastery.</p></div>
        <div className="card"><h3>🔒 Privacy by Design</h3><p>Minimal PII, SSO, and district data controls.</p></div>
      </section>
    </div>
  )
}
