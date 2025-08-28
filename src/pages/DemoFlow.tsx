import React, { useState } from 'react'

type Step = 'video'|'game'|'revision'

const INIT = { step:'video' as Step, attempts:0, slope:'', intercept:'', hint:'', success:false }

export default function DemoFlow(){
  const [s, set] = useState(INIT)

  function attempt(){
    const attempts = s.attempts + 1
    let hint = ''; let success = false
    if (s.slope==='2' && s.intercept==='3') success = true
    else if (attempts===2) hint = 'Hint: Try slope m = 2'
    else if (attempts>=4) hint = 'Scaffold: slope m = 2 and intercept b = 3'
    const step: Step = success ? 'revision' : 'game'
    set({ ...s, attempts, hint, success, step })
  }

  return (
    <div className="grid grid-2">
      {/* Left panel */}
      <div className="card">
        <h2>Demo: Linear Functions</h2>
        <p>Flow: Video setup → Game/Test → Revision video (auto after success)</p>

        {s.step==='video' && (
          <div>
            <div className="card" style={{height:240, display:'grid', placeItems:'center'}}>Intro video placeholder</div>
            <button className="btn primary" style={{marginTop:12}} onClick={()=> set({...s, step:'game'})}>Start Game</button>
          </div>
        )}

        {s.step==='game' && (
          <div>
            <div className="card" style={{height:240, display:'grid', placeItems:'center'}}>
              {s.success ? 'Great job!' : 'Interactive canvas placeholder'}
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginTop:12}}>
              <label>m (slope)<input value={s.slope} onChange={e=>set({...s, slope:e.target.value})}/></label>
              <label>b (intercept)<input value={s.intercept} onChange={e=>set({...s, intercept:e.target.value})}/></label>
            </div>
            <div style={{display:'flex', gap:8, marginTop:12}}>
              <button className="btn primary" onClick={attempt}>Submit Attempt</button>
              <button className="btn" onClick={()=> set(INIT)}>Reset</button>
            </div>
            <div style={{marginTop:8, color:'#b45309'}}>{s.hint}</div>
            <div style={{marginTop:8, color:'#64748b'}}>Attempts: {s.attempts}</div>
          </div>
        )}

        {s.step==='revision' && (
          <div>
            <div className="card" style={{height:240, display:'grid', placeItems:'center'}}>Revision video: Why m=2, b=3 works</div>
            <p><strong>Debrief:</strong> Slope m scales with distance; intercept b captures fixed prep time.</p>
            <button className="btn" onClick={()=> set(INIT)} style={{marginTop:12}}>Replay</button>
          </div>
        )}
      </div>

      {/* Right panel: mini analytics */}
      <div className="card">
        <h2>Mini Analytics (mock)</h2>
        <ul>
          <li>Attempts so far: <strong>{s.attempts}</strong></li>
          <li>Hints shown: <strong>{s.attempts>=2 ? (s.attempts>=4?2:1):0}</strong></li>
          <li>Status: <strong>{s.success ? 'Success' : (s.step==='video' ? 'Ready' : 'In progress')}</strong></li>
        </ul>
        <p style={{color:'#64748b'}}>This panel is where you’d log events to your analytics SDK.</p>
      </div>
    </div>
  )
}
