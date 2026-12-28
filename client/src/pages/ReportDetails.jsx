import { useEffect,useState } from 'react';
import { Link,useNavigate,useParams } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage,Loading } from '../components/Feedback';
export default function ReportDetails(){
  const {id}=useParams(),navigate=useNavigate(),{user}=useAuth();
  const [report,setReport]=useState(null),[contact,setContact]=useState(null),[error,setError]=useState(''),[loading,setLoading]=useState(true),[contactLoading,setContactLoading]=useState(false),[editing,setEditing]=useState(false),[saving,setSaving]=useState(false),[draft,setDraft]=useState(null);
  useEffect(()=>{apiRequest(`/reports/${id}`).then(r=>setReport(r.data)).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[id]);
  async function revealContact(){if(!user){navigate('/login');return;}setContactLoading(true);setError('');try{const r=await apiRequest(`/reports/${id}/contact`);setContact(r.data);}catch(e){setError(e.message);}finally{setContactLoading(false);}}
  async function saveAdminChanges(e){e.preventDefault();setSaving(true);setError('');try{const r=await apiRequest(`/reports/${id}`,{method:'PATCH',body:JSON.stringify(draft)});setReport(r.data);setEditing(false);}catch(e){setError(e.message);}finally{setSaving(false);}}
  async function deleteReport(){if(!window.confirm('Delete this report? This action cannot be undone.'))return;try{await apiRequest(`/reports/${id}`,{method:'DELETE'});navigate('/browse');}catch(e){setError(e.message);}}
  if(loading)return <Loading text="Loading report..."/>;
  if(!report)return <section className="page-section"><ErrorMessage>{error||'Report not found.'}</ErrorMessage><Link className="text-link" to="/browse">Back to browse</Link></section>;
  return <section className="page-section narrow-section"><div className="detail-card"><div className="detail-image">{report.imageUrl?<img src={report.imageUrl} alt={report.itemName}/>:<span>{report.categoryName}</span>}</div><div className="detail-body">
    <span className={`pill ${report.reportType==='LOST'?'pill-lost':'pill-found'}`}>{report.reportType}</span><h1>{report.itemName}</h1><p>{report.description}</p>
    <dl className="detail-list"><div><dt>Category</dt><dd>{report.categoryName}</dd></div><div><dt>Location</dt><dd>{report.location}</dd></div><div><dt>Date</dt><dd>{new Date(report.itemDate).toLocaleDateString()}</dd></div><div><dt>Status</dt><dd>{report.status}</dd></div></dl>
    <ErrorMessage>{error}</ErrorMessage>{!contact?<button className="button button-primary" onClick={revealContact} disabled={contactLoading}>{contactLoading?'Loading contact...':'Contact reporter'}</button>:<div className="contact-box"><strong>Reporter contact</strong><span>{contact.contactMethod}: {contact.contactValue}</span></div>}
    {user?.role==='ADMIN'&&<div className="admin-actions"><button className="button button-outline button-small" onClick={()=>{setDraft({itemName:report.itemName,description:report.description,location:report.location,itemDate:String(report.itemDate).slice(0,10),reportType:report.reportType});setEditing(v=>!v);}}>{editing?'Close editor':'Edit report'}</button><button className="button button-danger button-small" onClick={deleteReport}>Delete report</button></div>}
    {editing&&<form className="admin-edit-form" onSubmit={saveAdminChanges}><label><span>Item name</span><input required value={draft.itemName} onChange={e=>setDraft(d=>({...d,itemName:e.target.value}))}/></label><label><span>Description</span><textarea required rows="3" value={draft.description} onChange={e=>setDraft(d=>({...d,description:e.target.value}))}/></label><label><span>Location</span><input required value={draft.location} onChange={e=>setDraft(d=>({...d,location:e.target.value}))}/></label><label><span>Report type</span><select value={draft.reportType} onChange={e=>setDraft(d=>({...d,reportType:e.target.value}))}><option value="LOST">Lost</option><option value="FOUND">Found</option></select></label><label><span>Date</span><input type="date" required value={draft.itemDate} onChange={e=>setDraft(d=>({...d,itemDate:e.target.value}))}/></label><button className="button button-primary" disabled={saving}>{saving?'Saving...':'Save changes'}</button></form>}
    <Link className="text-link back-link" to="/browse">← Back to reports</Link></div></div></section>;
}
