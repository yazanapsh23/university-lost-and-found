import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, signOut } = useAuth();
  return <div className="app-shell"><header className="topbar"><div className="topbar-inner">
    <Link className="brand" to="/">Campus <span>Lost &amp; Found</span></Link>
    <nav className="nav-links" aria-label="Main navigation"><NavLink to="/" end>Home</NavLink><NavLink to="/browse">Browse Items</NavLink><NavLink to="/report">Report Item</NavLink>{user && <NavLink to="/my-reports">My Reports</NavLink>}<NavLink to="/matches">Smart Matches</NavLink></nav>
    <div className="account-actions">{user ? <><span className="user-label">{user.name}</span><button className="button button-quiet button-small" onClick={signOut}>Sign out</button></> : <Link className="button button-light button-small" to="/login">Sign in</Link>}</div>
  </div></header><main className="main-content"><Outlet /></main><footer className="footer">University Lost and Found Management System · Academic prototype</footer></div>;
}
