// Set VITE_API_URL to use your backend. Without it, the app runs on sample data.
const BASE = import.meta.env.VITE_API_URL
export const demo = !BASE
const db = {
  users: [{id:1,name:'Asha Rao',email:'asha@example.com',type:'Signing'},{id:2,name:'Ravi Kumar',email:'ravi@example.com',type:'Hearing'},{id:3,name:'Meena Iyer',email:'meena@example.com',type:'Signing'}],
  signs: [{id:1,name:'Hello',language:'ISL',type:'Word'},{id:2,name:'Thank you',language:'ISL',type:'Phrase'},{id:3,name:'A',language:'ASL',type:'Alphabet'}],
  logs: [{id:1,mode:'Sign to text',language:'English',date:'2026-12-25T10:24'},{id:2,mode:'Text to sign',language:'English',date:'2026-12-25T10:20'},{id:3,mode:'Text to sign',language:'English',date:'2026-12-24T16:05'}],
}
async function req(path, options = {}) {
  const token = sessionStorage.getItem('token')
  const json = options.body && !(options.body instanceof FormData)
  const res = await fetch(BASE + path, {...options, headers:{...(json && {'Content-Type':'application/json'}), ...(token && {Authorization:`Bearer ${token}`})}})
  if (res.status === 401 && token) { sessionStorage.clear(); location.assign('/login') }
  if (!res.ok) throw new Error((await res.json().catch(()=>({}))).message || `Request failed (${res.status})`)
  return res.status === 204 ? null : res.json()
}
const post = (path, data) => demo ? Promise.resolve({token:'demo'}) : req(path,{method:'POST',body:JSON.stringify(data)})
export const login = d => post('/auth/login', d)
export const forgot = d => post('/auth/forgot-password', d)
export const reset = d => post('/auth/reset-password', d)
export const list = name => demo ? Promise.resolve([...db[name]]) : req('/'+name)
export const remove = async (name,id) => demo ? void (db[name] = db[name].filter(x=>x.id!==id)) : req(`/${name}/${id}`,{method:'DELETE'})
export const addSign = async form => demo ? void db.signs.push({id:Date.now(),name:form.get('name'),language:form.get('language'),type:form.get('type')}) : req('/signs',{method:'POST',body:form})
export const report = () => demo ? Promise.resolve({daily:[40,75,28,88,56,80,48],sessions:415,activeUsers:62,accuracy:null}) : req('/reports/summary')
