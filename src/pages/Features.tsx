import React from 'react'

export default function Features(){
  return (
    <div className="grid grid-2">
      <div className="card">
        <h2>For Students</h2>
        <ol>
          <li>Video Setup</li>
          <li>Game/Test</li>
          <li>Revision Video</li>
        </ol>
        <p>Lower anxiety, more engagement, and immediate feedback.</p>
      </div>
      <div className="card">
        <h2>For Teachers</h2>
        <ul>
          <li>Customizable analytics cards</li>
          <li>Standards mastery & misconceptions</li>
          <li>Exports (CSV, Classroom)</li>
        </ul>
      </div>
      <div className="card">
        <h2>For Schools</h2>
        <p>Browser-first PWA; SSO with Google/Microsoft; privacy by design.</p>
      </div>
      <div className="card">
        <h2>Implementation</h2>
        <p>Works on Chromebooks, iPads, and desktops. Optional offline cache.</p>
      </div>
    </div>
  )
}
