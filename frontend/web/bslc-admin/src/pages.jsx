import {useEffect,useRef,useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import * as api from './api'
import {Icon} from './App'

function useData(load){
  const [data,setData]=useState(null),[error,setError]=useState('')
  const refresh=()=>load().then(setData).catch(e=>setError(e.message))
  useEffect(()=>{refresh()},[])
  return {data,error,setError,refresh}
}
const Chips=({label,options,value,onChange})=><div className="chips" role="group" aria-label={label}>{options.map(o=><button type="button" key={o} aria-pressed={value===o} onClick={()=>onChange(o)}>{o}</button>)}</div>
const Status=({data,error})=>error?<p role="alert" className="error">{error}</p>:!data&&<p>Loading…</p>

function Records({name,noun,rows,title,sub,refresh,setError}){
  const [target,setTarget]=useState(null),dialog=useRef()
  useEffect(()=>{target&&dialog.current.showModal()},[target])
  const close=()=>{dialog.current.close();setTarget(null)}
  async function confirm(){try{await api.remove(name,target.id);await refresh()}catch(e){setError(e.message)}close()}
  return <>{rows.length===0&&<p>No {noun}s found.</p>}
    <ul>{rows.map(r=><li key={r.id} className="card"><span className="badge" aria-hidden="true">{noun==='log'?'#':title(r)[0]}</span><div><b>{title(r)}</b><small>{sub(r)}</small></div>
      <button className="icon" aria-label={`Delete ${title(r)}`} onClick={()=>setTarget(r)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button></li>)}</ul>
    <dialog ref={dialog} onClose={()=>setTarget(null)}><h2>Delete this {noun}?</h2><p>This {noun} will be permanently removed.</p>
      <button className="outline" onClick={close}>Cancel</button><button onClick={confirm}>Delete</button></dialog></>
}
const Chart=({values})=><div className="chart" role="img" aria-label={`Translations for the last 7 days: ${values.join(', ')}`}>{values.map((v,i)=><div key={i}><span>{v}</span><i style={{height:`${v/Math.max(...values,1)*130}px`}}/><small>{new Date(Date.now()-(values.length-1-i)*864e5).toLocaleDateString('en',{weekday:'short'})}</small></div>)}</div>
export function Dashboard(){
  const {data,error}=useData(()=>Promise.all([...['users','logs','signs'].map(api.list),api.report()]))
  return <><section className="hero"><img src="/logo.svg" width="72" alt=""/><div><h1>Admin Dashboard</h1><p>Welcome, Admin</p></div></section><Status data={data} error={error}/>
    {data&&<><div className="grid stats">{[['Users','Users'],['Translations','Logs'],['Signs','Signs']].map(([n,icon],i)=><div key={n} className="panel"><Icon name={icon}/><strong>{data[i].length}</strong>{n}</div>)}</div>
    <section className="panel"><h2>Translations, last 7 days</h2><Chart values={data[3].daily}/></section></>}
    <div className="grid">{[['users','Users','Manage User Accounts','View, track or delete accounts'],['logs','Logs','Manage Translation Logs','Review session records'],['signs','Signs','Manage Signs','Add or update sign library'],['reports','Reports','Manage Reports','Usage and recognition reports']].map(([to,icon,t,s])=><Link key={to} to={'/'+to} className="card tile"><span className="badge"><Icon name={icon}/></span><div><b>{t}</b><small>{s}</small></div></Link>)}</div></>
}
export function Users(){
  const d=useData(()=>api.list('users')),[q,setQ]=useState(''),[type,setType]=useState('All')
  const rows=(d.data||[]).filter(u=>(type==='All'||u.type===type)&&(u.name+u.email).toLowerCase().includes(q.toLowerCase()))
  return <><h1>Manage User Accounts</h1><input type="search" aria-label="Search users" placeholder="Search users..." value={q} onChange={e=>setQ(e.target.value)}/>
    <Chips label="User type" options={['All','Signing','Hearing']} value={type} onChange={setType}/><Status {...d}/>
    {d.data&&<Records {...d} name="users" noun="user" rows={rows} title={u=>u.name} sub={u=>`${u.email}, ${u.type}`}/>}</>
}
export function Signs(){
  const d=useData(()=>api.list('signs')),[q,setQ]=useState('')
  const rows=(d.data||[]).filter(s=>s.name.toLowerCase().includes(q.toLowerCase()))
  return <><h1>Manage Signs</h1><input type="search" aria-label="Search signs" placeholder="Search signs..." value={q} onChange={e=>setQ(e.target.value)}/><Status {...d}/>
    {d.data&&<Records {...d} name="signs" noun="sign" rows={rows} title={s=>s.name} sub={s=>`${s.language}, ${s.type}`}/>}
    <Link className="button" to="/signs/new">+ Add New Sign</Link></>
}
export function AddSign(){
  const nav=useNavigate(),[language,setLanguage]=useState('ISL'),[type,setType]=useState('Word'),[video,setVideo]=useState(''),[preview,setPreview]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false)
  useEffect(()=>()=>{video&&URL.revokeObjectURL(video)},[video])
  async function save(e){
    e.preventDefault();setBusy(true)
    const form=new FormData(e.target);form.set('language',language);form.set('type',type)
    try{await api.addSign(form);nav('/signs')}catch(x){setError(x.message);setBusy(false)}
  }
  return <form onSubmit={save}><h1>Add New Sign</h1><label>Sign name<input name="name" required/></label>
    <span>Language</span><Chips label="Language" options={['ISL','ASL','BSL']} value={language} onChange={setLanguage}/>
    <span>Type</span><Chips label="Type" options={['Word','Phrase','Alphabet']} value={type} onChange={setType}/>
    <label className="upload">Record or upload sign video<input name="video" type="file" accept="video/*" required onChange={e=>setVideo(e.target.files[0]?URL.createObjectURL(e.target.files[0]):'')}/></label>
    {video&&<video src={video} controls/>}
    <button type="button" className="outline" onClick={()=>setPreview(true)}>Generate 3D avatar preview</button>
    {preview&&<p role="status">Avatar preview is not connected yet. It needs your 3D avatar service.</p>}
    {error&&<p role="alert" className="error">{error}</p>}
    <button disabled={busy}>{busy?'Saving…':'Save Sign'}</button><Link to="/signs">Cancel</Link></form>
}
export function Logs(){
  const d=useData(()=>api.list('logs')),[f,setF]=useState({date:'',mode:'',language:''})
  const day=l=>l.date.slice(0,10),title=l=>`Session #${String(l.id).padStart(4,'0')}`
  const rows=(d.data||[]).filter(l=>(!f.date||day(l)===f.date)&&(!f.mode||l.mode===f.mode)&&(!f.language||l.language===f.language))
  const select=(k,label)=><select aria-label={label} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}><option value="">{label}: all</option>{[...new Set((d.data||[]).map(l=>l[k]))].map(v=><option key={v}>{v}</option>)}</select>
  function exportCsv(){
    const cell=v=>`"${String(v).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`
    const csv=[['id','mode','language','date'],...rows.map(l=>[l.id,l.mode,l.language,l.date])].map(r=>r.map(cell).join(',')).join('\n')
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='translation-logs.csv';a.click();URL.revokeObjectURL(a.href)
  }
  return <><h1>Manage Translation Logs</h1><div className="filters"><input type="date" aria-label="Date" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/>{select('mode','Mode')}{select('language','Language')}</div><Status {...d}/>
    {d.data&&<Records {...d} name="logs" noun="log" rows={rows} title={title} sub={l=>`${l.mode}, ${l.language}, ${l.date.replace('T',' ')}`}/>}
    <button className="outline" onClick={exportCsv} disabled={!rows.length}>Export Logs</button></>
}
export function Reports(){
  const d=useData(api.report),[open,setOpen]=useState(''),r=d.data
  return <><h1>Manage Reports</h1><Status {...d}/>{r&&<>
    <p>Translations (last 7 days)</p><Chart values={r.daily}/>
    {[['Usage Report','Sessions and active users',`${r.sessions} sessions, ${r.activeUsers} active users`],['Recognition Report','Sign recognition accuracy',r.accuracy==null?'No accuracy data yet.':`${r.accuracy}% accuracy`]].map(([t,s,body])=><div key={t}><button className="card" aria-expanded={open===t} onClick={()=>setOpen(open===t?'':t)}><div><b>{t}</b><small>{s}</small></div>›</button>{open===t&&<p>{body}</p>}</div>)}
    <button onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'}));a.download='report.json';a.click()}}>Generate Report</button></>}</>
}
