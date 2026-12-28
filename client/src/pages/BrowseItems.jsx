import { useEffect,useState } from 'react';
import { apiRequest,queryString } from '../api';
import ReportCard from '../components/ReportCard';
import { EmptyState,ErrorMessage,Loading } from '../components/Feedback';
export default function BrowseItems() {
  const [reports,setReports]=useState([]),[categories,setCategories]=useState([]),[filters,setFilters]=useState({q:'',categoryId:'',reportType:''}),[loading,setLoading]=useState(true),[error,setError]=useState('');
  async function load(nextFilters=filters){setLoading(true);setError('');try{const r=await apiRequest(`/reports${queryString(nextFilters)}`);setReports(r.data||[]);}catch(e){setError(e.message);}finally{setLoading(false);}}
  useEffect(()=>{apiRequest('/reports/categories').then(r=>setCategories(r.data||[])).catch(e=>setError(e.message));load({q:'',categoryId:'',reportType:''});},[]);
  function update(key,value){setFilters(c=>({...c,[key]:value}));}
  function submit(e){e.preventDefault();load(filters);}
  return <section className="page-section"><div className="page-heading"><span className="eyebrow">Discover reports</span><h1>Browse items</h1><p>Search campus reports by keyword, category, or report type.</p></div>
    <form className="filter-panel" onSubmit={submit}><label className="search-field"><span>Search</span><input value={filters.q} onChange={e=>update('q',e.target.value)} placeholder="Try wallet, backpack, library..."/></label>
    <label><span>Category</span><select value={filters.categoryId} onChange={e=>update('categoryId',e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>)}</select></label>
    <label><span>Type</span><select value={filters.reportType} onChange={e=>update('reportType',e.target.value)}><option value="">Lost and Found</option><option value="LOST">Lost</option><option value="FOUND">Found</option></select></label><button className="button button-primary" type="submit">Search</button></form>
    <ErrorMessage>{error}</ErrorMessage>{loading?<Loading text="Loading reports..."/>:reports.length?<div className="report-grid">{reports.map(r=><ReportCard key={r.reportId} report={r}/>)}</div>:<EmptyState/>}</section>;
}
