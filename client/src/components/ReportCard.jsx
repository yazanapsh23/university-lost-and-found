import { Link } from 'react-router-dom';
export default function ReportCard({ report }) {
  return <article className="report-card"><div className="report-thumb">{report.imageUrl ? <img src={report.imageUrl} alt={report.itemName} /> : <span>{report.categoryName || 'Item'}</span>}</div>
    <div className="report-content"><div className="card-heading"><h3>{report.itemName}</h3><span className={`pill ${report.reportType === 'LOST' ? 'pill-lost' : 'pill-found'}`}>{report.reportType}</span></div>
    <p className="muted clamp-two">{report.description}</p><div className="meta-line"><span>{report.categoryName || 'Category'}</span><span>{report.location}</span></div>
    <div className="meta-line"><span>{report.itemDate ? new Date(report.itemDate).toLocaleDateString() : ''}</span><span className={`status-text ${report.status === 'RESOLVED' ? 'resolved' : ''}`}>{report.status}</span></div>
    <Link className="text-link" to={`/reports/${report.reportId}`}>View details →</Link></div></article>;
}
