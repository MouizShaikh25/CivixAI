import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ReportIssuePage from './pages/ReportIssuePage';
import TrackIssuePage from './pages/TrackIssuePage';
import AdminDashboard from './pages/AdminDashboard';
import { ShieldCheck, MapPin, List } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">CivicAI</span>
            </Link>
            <nav className="flex gap-4">
              <Link to="/report" className="text-slate-600 hover:text-blue-600 font-medium flex items-center gap-1">
                <MapPin className="h-4 w-4" /> Report Issue
              </Link>
              <Link to="/track" className="text-slate-600 hover:text-blue-600 font-medium">Track</Link>
              <Link to="/admin" className="text-slate-600 hover:text-blue-600 font-medium flex items-center gap-1">
                <List className="h-4 w-4" /> Admin
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/report" element={<ReportIssuePage />} />
            <Route path="/track" element={<TrackIssuePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-slate-400 py-8 text-center mt-auto">
          <p>&copy; {new Date().getFullYear()} CivicxAI. Hackathon Project.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
