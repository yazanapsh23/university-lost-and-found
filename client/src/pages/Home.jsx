import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import ReportCard from '../components/ReportCard';
import { ErrorMessage, Loading } from '../components/Feedback';
export default function Home() {
  const [reports,setReports]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
  useEffect(()=>{apiRequest('/reports?limit=3').then(r=>setReports(r.data||[])).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[]);
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">A more connected campus</span><h1>Lost something?<br/><span>Let's help you find it.</span></h1><p>A central place for university students to report lost items, share found belongings, and reconnect items with their owners.</p><div className="hero-actions"><Link className="button button-primary" to="/report?type=LOST">Report a lost item</Link><Link className="button button-outline" to="/report?type=FOUND">I found an item</Link></div></div><div className="hero-panel"><div className="hero-panel-icon">⌕</div><h2>One campus. One place.</h2><p>Browse reports and check possible matches in one organized platform.</p><Link className="text-link" to="/browse">Explore reports →</Link></div></section>
  <section className="section-block"><div className="section-heading"><div><span className="eyebrow">Latest activity</span><h2>Recently reported items</h2></div><Link className="text-link" to="/browse">Browse all →</Link></div><ErrorMessage>{error}</ErrorMessage>{loading?<Loading text="Loading recent reports..."/>:<div className="report-grid">{reports.map(r=><ReportCard key={r.reportId} report={r}/>)}</div>}</section>
  <section className="info-strip"><div><strong>Lost</strong><span>Tell the campus what you are looking for.</span></div><div><strong>Found</strong><span>Help someone recover a misplaced item.</span></div><div><strong>Matched</strong><span>Review possible matches suggested by the system.</span></div></section></>;
}
