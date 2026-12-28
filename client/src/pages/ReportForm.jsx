import { useEffect,useState } from 'react';
import { useLocation,useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/Feedback';
const initial={reportType:'LOST',itemName:'',description:'',categoryId:'',location:'',itemDate:'',imageUrl:'',contactMethod:'EMAIL',contactValue:''};
export default function ReportForm(){
  const [form,setForm]=useState(initial),[categories,setCategories]=useState([]),[error,setError]=useState(''),[saving,setSaving]=useState(false);
  const {user}=useAuth();const navigate=useNavigate(),location=useLocation();
  useEffect(()=>{const params=new URLSearchParams(location.search),type=params.get('type');if(type==='FOUND'||type==='LOST')setForm(c=>({...c,reportType:type}));apiRequest('/reports/categories').then(r=>setCategories(r.data||[])).catch(e=>setError(e.message));},[location.search]);
  function change(key,value){setForm(c=>({...c,[key]:value}));}
  async function submit(e){e.preventDefault();setError('');if(!user){navigate('/login',{state:{from:'/report'}});return;}setSaving(true);try{const payload={...form,categoryId:Number(form.categoryId),imageUrl:form.imageUrl.trim()||null};const r=await apiRequest('/reports',{method:'POST',body:JSON.stringify(payload)});navigate(`/reports/${r.data.reportId}`);}catch(e){setError(e.message);}finally{setSaving(false);}}
  return <section className="page-section narrow-section"><div className="page-heading"><span className="eyebrow">Share a report</span><h1>Report an item</h1><p>Provide clear details to help the right person recognize the item.</p></div>
    <form className="form-card" onSubmit={submit}><ErrorMessage>{error}</ErrorMessage><div className="segmented-control"><button type="button" className={form.reportType==='LOST'?'selected':''} onClick={()=>change('reportType','LOST')}>I lost an item</button><button type="button" className={form.reportType==='FOUND'?'selected':''} onClick={()=>change('reportType','FOUND')}>I found an item</button></div>
    <div className="form-grid"><label className="full-width"><span>Item name *</span><input required maxLength="120" value={form.itemName} onChange={e=>change('itemName',e.target.value)} placeholder="e.g. Black wallet"/></label>
    <label className="full-width"><span>Description *</span><textarea required rows="4" value={form.description} onChange={e=>change('description',e.target.value)} placeholder="Describe the item and identifying details"/></label>
    <label><span>Category *</span><select required value={form.categoryId} onChange={e=>change('categoryId',e.target.value)}><option value="">Choose category</option>{categories.map(c=><option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>)}</select></label>
    <label><span>Location *</span><input required value={form.location} onChange={e=>change('location',e.target.value)} placeholder="e.g. University Library"/></label>
    <label><span>Date *</span><input required type="date" value={form.itemDate} onChange={e=>change('itemDate',e.target.value)}/></label>
    <label><span>Image URL (optional)</span><input type="url" value={form.imageUrl} onChange={e=>change('imageUrl',e.target.value)} placeholder="https://..."/></label>
    <label><span>Contact method *</span><select value={form.contactMethod} onChange={e=>change('contactMethod',e.target.value)}><option value="EMAIL">Email</option><option value="PHONE">Phone</option><option value="OTHER">Other</option></select></label>
    <label><span>Contact information *</span><input required value={form.contactValue} onChange={e=>change('contactValue',e.target.value)} placeholder="Email address or phone"/></label></div>
    <p className="form-note">Contact details are stored with the report and returned only through the authenticated contact endpoint.</p>
    <button className="button button-primary button-wide" type="submit" disabled={saving}>{saving?'Submitting...':'Submit report'}</button>{!user&&<p className="form-note">You need to sign in before submitting a report.</p>}</form></section>;
}
