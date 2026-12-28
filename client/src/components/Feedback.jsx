export function Loading({ text = 'Loading...' }) { return <div className="feedback">{text}</div>; }
export function ErrorMessage({ children }) { return children ? <div className="alert alert-error" role="alert">{children}</div> : null; }
export function EmptyState({ title = 'No reports found', text = 'Try changing your search or filters.' }) { return <div className="empty-state"><div className="empty-icon">⌕</div><h3>{title}</h3><p>{text}</p></div>; }
