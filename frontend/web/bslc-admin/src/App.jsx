import {useEffect,useState} from 'react'
import {Routes,Route,Navigate,Outlet,NavLink,Link,useNavigate} from 'react-router-dom'
import {Login,Forgot,Change} from './auth'
import {Dashboard,Users,Logs,Signs,AddSign,Reports} from './pages'

const icons={Dashboard:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',Users:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 010 7M18 15c2.500.600 4 2.800 4 6',Logs:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',Signs:'M8 13V5a1.500 1.500 0 013 0v6V4a1.500 1.500 0 013 0v7V6a1.500 1.500 0 013 0v9c0 4-2 6-6 6-3 0-4-1-7-7 0-2 2-2 4 1',Reports:'M4 20V10M10 20V4M16 20v-7M22 20H2'}
export const Icon=({name})=><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>

function Splash(){
  const nav = useNavigate()
  useEffect(()=>{const t=setTimeout(()=>nav('/login',{replace:true}),1500);return()=>clearTimeout(t)},[nav])
  return <main className="center"><img src="/logo.svg" width="140" alt="BSLC logo"/><h1>BSLC</h1><p>Bidirectional Sign Language Communication</p><progress aria-label="Loading"/></main>
}
function Shell(){
  const nav = useNavigate()
  if(!sessionStorage.getItem('token')) return <Navigate to="/login" replace/>
  return <div className="shell">
    <header><Link to="/dashboard"><img src="/logo.svg" width="44" alt="BSLC home"/><b>BSLC</b></Link>
      <span><span className="avatar" aria-label="Signed in as admin">A</span><button className="outline" onClick={()=>{sessionStorage.clear();nav('/login')}}>Logout</button></span></header>
    <nav>{['Dashboard','Users','Logs','Signs','Reports'].map(n=><NavLink key={n} to={'/'+n.toLowerCase()}><Icon name={n}/>{n}</NavLink>)}</nav>
    <main><Outlet/></main>
  </div>
}
export default function App(){
  return <Routes>
    <Route path="/" element={<Splash/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/forgot" element={<Forgot/>}/>
    <Route path="/change-password" element={<Change/>}/>
    <Route element={<Shell/>}>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/users" element={<Users/>}/>
      <Route path="/logs" element={<Logs/>}/>
      <Route path="/signs" element={<Signs/>}/>
      <Route path="/signs/new" element={<AddSign/>}/>
      <Route path="/reports" element={<Reports/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/"/>}/>
  </Routes>
}
