import React from 'react'
import { Link } from 'react-router-dom'

function ScenarioCard({title, subtitle}:{title:string,subtitle:string}){
  return (
    <div className="card">
      <div style={{fontSize:12, textTransform:'uppercase', color:'#0e7490'}}>Linear Functions</div>
      <h3 style={{marginTop:6}}>{title}</h3>
      <p style={{color:'#64748b'}}>{subtitle}</p>
      <div style={{marginTop:10}}><Link className="btn" to="/demo">Play Demo</Link></div>
    </div>
  )
}

export default function Scenarios(){
  return (
    <div>
      <h2>Scenarios by Concept</h2>
      <div className="grid grid-3">
        <ScenarioCard title="Delivery Route Optimizer" subtitle="Tune slope/intercept to hit time windows and tip bonuses."/>
        <ScenarioCard title="Concert Budget Manager" subtitle="Balance cost and revenue lines to break even."/>
        <ScenarioCard title="Solar Savings Planner" subtitle="Model savings as linear functions across seasons."/>
      </div>
    </div>
  )
}
