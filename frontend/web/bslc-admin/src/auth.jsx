import {useState} from 'react'
import {Link,useNavigate,useLocation} from 'react-router-dom'
import * as api from './api'

function AuthForm({title,note,fields,action,onSubmit,children}){
  const [error,setError]=useState(''),[busy,setBusy]=useState(false)
  async function submit(e){
    e.preventDefault();setError('');setBusy(true)
    try{await onSubmit(Object.fromEntries(new FormData(e.target)))}catch(x){setError(x.message)}
    setBusy(false)
  }
  return <main className="auth"><aside><img src="/logo.svg" width="120" alt="BSLC logo"/><h2>BSLC</h2><p>Bidirectional Sign Language Communication</p></aside>
    <form onSubmit={submit}><h1>{title}</h1>{note&&<p>{note}</p>}
      {fields.map(([name,label,type])=><label key={name}>{label}<input name={name} type={type} required minLength={name.includes('ew')||name==='confirm'?8:undefined}/></label>)}
      {error&&<p role="alert" className="error">{error}</p>}
      <button disabled={busy}>{busy?'Please wait…':action}</button>{children}
    </form></main>
}
export function Login(){
  const nav=useNavigate()
  return <AuthForm title="Admin Log-in" action="Log In" fields={[['email','Admin email','email'],['password','Password','password']]}
    onSubmit={async d=>{const r=await api.login(d);sessionStorage.setItem('token',r.token);nav('/dashboard')}}>
    <Link to="/forgot">Forgot password?</Link><small>Authorized administrators only</small></AuthForm>
}
export function Forgot(){
  const nav=useNavigate()
  return <AuthForm title="Forgot Password" note="Enter your registered email. We will send a 6-digit code." action="Send Reset Code" fields={[['email','Email address','email']]}
    onSubmit={async d=>{await api.forgot(d);nav('/change-password',{state:d})}}><Link to="/login">Back to Log In</Link></AuthForm>
}
export function Change(){
  const nav=useNavigate(),email=useLocation().state?.email
  return <AuthForm title="Change Password" note="Create a new password of at least 8 characters." action="Change Password"
    fields={[...(email?[]:[['email','Email address','email']]),['code','Verification code','text'],['newPassword','New password','password'],['confirm','Confirm new password','password']]}
    onSubmit={async d=>{if(d.newPassword!==d.confirm)throw new Error('The two passwords do not match.');await api.reset({email,...d});nav('/login')}}><Link to="/login">Back to Log In</Link></AuthForm>
}
