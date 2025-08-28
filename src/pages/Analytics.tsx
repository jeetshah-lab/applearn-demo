import React, { useMemo, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, ScatterChart, Scatter
} from 'recharts'

type Student = {
  id:string;
  name:string;
  mastery:number;     // 0-100
  attempts:number;
  hintRate:number;    // 0-1
  timeMin:number;
  completionHistory:number[]; // 6 points e.g., past weeks
}

const NAMES = ['Ava Thompson','Liam Rodriguez','Noah Patel','Emma Nguyen','Olivia Johnson','William Chen','Sophia Martinez','Mason Brown','Isabella Davis','James Wilson','Ethan Garcia','Mia Anderson','Lucas Moore','Amelia Taylor','Michael White','Benjamin Thomas','Charlotte Harris','Elijah Clark','Harper Lewis','Daniel Young','Aria Hall','Henry King','Scarlett Wright','Alexander Scott','Abigail Green']

const rnd = (a:number,b:number)=> Math.round((Math.random()*(b-a)+a)*100)/100
const clamp = (v:number,min:number,max:number)=> Math.max(min, Math.min(max,v))

function makeStudent(i:number): Student{
  const mastery = Math.round(rnd(45,95))
  const attempts = Math.round(rnd(2,10))
  const hintRate = rnd(0.05,0.4)
  const timeMin = Math.round(rnd(40,260))
  const base = mastery - 20
  const hist = Array.from({length:6}, (_,k)=> clamp(Math.round(base + k*4 + (Math.random()*10-5)), 0, 100))
  return { id:`s${i}`, name:NAMES[i%NAMES.length], mastery, attempts, hintRate, timeMin, completionHistory: hist }
}

const STUDENTS: Student[] = Array.from({length: 26}, (_,i)=> makeStudent(i))

type Card = { id:string; title:string; metric:'mastery'|'attempts'|'hintRate'|'timeMin'; op:'>'|'>='|'<'|'<='|'=='; threshold:number }

const DEFAULT: Card[] = [
  { id:'c1', title:'Needs Reteach (Mastery < 60)', metric:'mastery', op:'<', threshold:60 },
  { id:'c2', title:'High Hint Use (> 0.30)', metric:'hintRate', op:'>', threshold:0.30 },
  { id:'c3', title:'Fast Finishers (Time < 60m)', metric:'timeMin', op:'<', threshold:60 },
]

function passes(v:number, op:Card['op'], t:number){
  switch(op){ case '>': return v>t; case '>=': return v>=t; case '<': return v<t; case '<=': return v<=t; case '==': return v===t; }
}

function toCSV(rows: Record<string, any>[], headers: string[]){
  const esc = (x:any)=> JSON.stringify(x ?? '')
  const head = headers.join(',')
  const body = rows.map(r => headers.map(h=> esc(r[h])).join(',')).join('\n')
  return head + '\n' + body
}

export default function Analytics(){
  const [cards, setCards] = useState<Card[]>(()=>{
    const saved = localStorage.getItem('cards_v2')
    return saved ? JSON.parse(saved) : DEFAULT
  })
  const [builder, setBuilder] = useState<Card>({ id:'new', title:'', metric:'mastery', op:'>=', threshold:70 })

  // Derived datasets
  const masteryBuckets = useMemo(()=>{
    const buckets: Record<string, number> = { '90–100':0,'75–89':0,'60–74':0,'<60':0 }
    STUDENTS.forEach(s=>{
      if (s.mastery>=90) buckets['90–100']++
      else if (s.mastery>=75) buckets['75–89']++
      else if (s.mastery>=60) buckets['60–74']++
      else buckets['<60']++
    })
    return Object.entries(buckets).map(([range,count])=>({ range, count }))
  }, [])

  const completionTrend = useMemo(()=>{
    // average each index across students
    const pts: { week:string; completion:number }[] = []
    for (let i=0;i<6;i++){
      const avg = STUDENTS.reduce((acc,s)=> acc + s.completionHistory[i], 0) / STUDENTS.length
      pts.push({ week: 'W'+(i+1), completion: Math.round(avg) })
    }
    return pts
  }, [])

  const scatterData = useMemo(()=> STUDENTS.map(s => ({
    name: s.name, mastery: s.mastery, hintRate: Number(s.hintRate.toFixed(2))
  })), [])

  const results = useMemo(()=> cards.map(c=>{
    const matched = STUDENTS.filter(s => passes(s[c.metric], c.op, c.threshold))
    return { c, matched }
  }), [cards])

  const exportStudentsCSV = ()=>{
    const headers = ['id','name','mastery','attempts','hintRate','timeMin']
    const rows = STUDENTS.map(s => ({ id:s.id, name:s.name, mastery:s.mastery, attempts:s.attempts, hintRate:s.hintRate, timeMin:s.timeMin }))
    const csv = toCSV(rows, headers)
    const blob = new Blob([csv], { type:'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href=url; a.download='students_metrics.csv'; a.click(); setTimeout(()=> URL.revokeObjectURL(url), 500)
  }

  const exportCardsCSV = ()=>{
    const headers = ['cardTitle','metric','op','threshold','studentId','studentName']
    const rows: Record<string, any>[] = []
    results.forEach(({c, matched})=>{
      matched.forEach(s=> rows.push({
        cardTitle: c.title, metric:c.metric, op:c.op, threshold:c.threshold, studentId:s.id, studentName:s.name
      }))
    })
    const csv = toCSV(rows, headers)
    const blob = new Blob([csv], { type:'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href=url; a.download='card_matches.csv'; a.click(); setTimeout(()=> URL.revokeObjectURL(url), 500)
  }

  return (
    <div>
      <h2>Teacher Analytics</h2>
      <p style={{color:'#64748b'}}>Custom cards + charts (mock data). Use the export buttons to download CSVs.</p>

      {/* KPI + actions */}
      <div style={{display:'flex', gap:8, flexWrap:'wrap', margin:'12px 0'}}>
        <button className="btn" onClick={exportStudentsCSV}>Export Students CSV</button>
        <button className="btn" onClick={exportCardsCSV}>Export Card Matches CSV</button>
        <button className="btn" onClick={()=>{ setCards(DEFAULT); localStorage.setItem('cards_v2', JSON.stringify(DEFAULT)) }}>Reset Cards</button>
      </div>

      {/* Charts grid */}
      <div className="grid grid-3" style={{marginTop:8}}>
        <div className="card" style={{height:300}}>
          <strong>Mastery Distribution</strong>
          <div style={{height:240}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={masteryBuckets}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="# of students" radius={[8,8,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{height:300}}>
          <strong>Avg Completion Trend</strong>
          <div style={{height:240}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={completionTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completion" name="Completion %" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{height:300}}>
          <strong>Hint Rate vs Mastery</strong>
          <div style={{height:240}}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="hintRate" name="Hint Rate" domain={[0,0.5]} />
                <YAxis type="number" dataKey="mastery" name="Mastery %" domain={[0,100]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Legend />
                <Scatter name="Students" data={scatterData} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Builder */}
      <div className="card" style={{marginTop:16}}>
        <h3>Create a custom card</h3>
        <div style={{display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr auto', gap:8}}>
          <input placeholder="Title" value={builder.title} onChange={e=>setBuilder({...builder, title:e.target.value})}/>
          <select value={builder.metric} onChange={e=>setBuilder({...builder, metric:e.target.value as any})}>
            <option value="mastery">Mastery %</option>
            <option value="attempts">Attempts</option>
            <option value="hintRate">Hint Rate</option>
            <option value="timeMin">Time (min)</option>
          </select>
          <select value={builder.op} onChange={e=>setBuilder({...builder, op:e.target.value as any})}>
            <option>{'>='}</option><option>{'>'}</option><option>{'<='}</option><option>{'<'}</option><option>{'=='}</option>
          </select>
          <input type="number" step="0.01" value={builder.threshold} onChange={e=>setBuilder({...builder, threshold:Number(e.target.value)})}/>
          <button className="btn" onClick={()=>{
            const id = String(Date.now())
            const c = { ...builder, id, title: builder.title || `${builder.metric} ${builder.op} ${builder.threshold}` }
            const next = [c, ...cards]; setCards(next); localStorage.setItem('cards_v2', JSON.stringify(next))
            setBuilder({ id:'new', title:'', metric:'mastery', op:'>=', threshold:70 })
          }}>Add</button>
          <button className="btn" onClick={()=>{ setCards([]); localStorage.setItem('cards_v2', JSON.stringify([])) }}>Clear</button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-3" style={{marginTop:16}}>
        {results.map(({c, matched}) => (
          <div key={c.id} className="card">
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <strong>{c.title}</strong>
              <button className="btn" onClick={()=>{
                const next = cards.filter(x=>x.id!==c.id); setCards(next); localStorage.setItem('cards_v2', JSON.stringify(next))
              }}>✕</button>
            </div>
            <div style={{color:'#64748b', fontSize:12, marginTop:6}}>Rule: {c.metric} {c.op} {c.threshold}</div>
            <div style={{fontSize:28, fontWeight:700, marginTop:8}}>{matched.length} <span style={{fontSize:14, fontWeight:500, color:'#64748b'}}>students</span></div>
            <div style={{display:'flex', flexWrap:'wrap', gap:6, marginTop:8}}>
              {matched.slice(0,8).map(s => <span key={s.id} className="badge">{s.name}</span>)}
              {matched.length>8 && <span style={{fontSize:12, color:'#64748b'}}>+{matched.length-8} more</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}