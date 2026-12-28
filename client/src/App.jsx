import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import BrowseItems from './pages/BrowseItems';
import ReportForm from './pages/ReportForm';
import ReportDetails from './pages/ReportDetails';
import MyReports from './pages/MyReports';
import SmartMatches from './pages/SmartMatches';
import Login from './pages/Login';
import './styles.css';
export default function App() {
  return <BrowserRouter><AuthProvider><Routes><Route element={<Layout />}>
    <Route path="/" element={<Home />} /><Route path="/browse" element={<BrowseItems />} />
    <Route path="/report" element={<ReportForm />} /><Route path="/reports/:id" element={<ReportDetails />} />
    <Route path="/my-reports" element={<MyReports />} /><Route path="/matches" element={<SmartMatches />} />
    <Route path="/login" element={<Login />} /><Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes></AuthProvider></BrowserRouter>;
}
