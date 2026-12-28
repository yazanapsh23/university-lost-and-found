import { useEffect,useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { EmptyState,ErrorMessage,Loading } from '../components/Feedback';
import ReportCard from '../components/ReportCard';
export default function MyReports(){
  const {user}=useAuth(),navigate=useNavigate();const [reports,setReports]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
  useEffect(()=>{if(!user){navigate('/login');return;}apiRequest('/reports/my').then(r=>setReports(r.data||[])).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[user,navigate]);
  async function resolveReport(id){try{await apiRequest(`/reports/${id}/status`,{method:'PATCH',body:JSON.stringify({status:'RESOLVED'})});setReports(items=>items.map(item=>item.reportId===id?{...item,status:'RESOLVED'}:item));}catch(e){setError(e.message);}}
  if(loading)return <Loading text="Loading your reports..."/>;
  return <section className="page-section"><div className="page-heading"><span className="eyebrow">Your activity</span><h1>My reports</h1><p>Review the reports you have submitted and update their status.</p></div><ErrorMessage>{error}</ErrorMessage>
  {reports.length?<div className="report-grid">{reports.map(r=><div key={r.reportId} className="report-card-wrap"><ReportCard report={r}/>{r.status==='OPEN'&&<button className="button button-outline button-small resolve-button" onClick={()=>resolveReport(r.reportId)}>Mark as resolved</button>}</div>)}</div>:<EmptyState title="You have not submitted any reports yet" text="Create a lost or found report to see it here."/>}<Link className="button button-primary" to="/report">Create a report</Link></section>;
}
