import { useState } from 'react';
import { useLocation,useNavigate,Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/Feedback';
export default function Login(){
  const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const {signIn}=useAuth(),location=useLocation(),navigate=useNavigate();
  async function submit(e){e.preventDefault();setBusy(true);setError('');try{const session=await apiRequest('/auth/login',{method:'POST',body:JSON.stringify({email,password})});signIn(session);navigate(location.state?.from||'/my-reports');}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <section className="page-section narrow-section"><div className="page-heading"><span className="eyebrow">Welcome back</span><h1>Sign in</h1><p>Sign in to submit reports and view your own reports.</p></div><form className="form-card" onSubmit={submit}><ErrorMessage>{error}</ErrorMessage><label><span>Email</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)}/></label><label><span>Password</span><input required type="password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="button button-primary button-wide" disabled={busy}>{busy?'Signing in...':'Sign in'}</button><p className="form-note">Demo accounts are configured by the project team in the backend environment. Public self-registration is not part of the approved Stage 1 requirements.</p><Link className="text-link" to="/">Return to home</Link></form></section>;
}
