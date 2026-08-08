import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle, Cpu, BarChart3 } from 'lucide-react';

function LandingPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
          Smarter Civic Reporting.<br />
          <span className="text-blue-600">Faster Public Response.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-3xl mx-auto">
          Report local problems and let AI organize, prioritize and route them to the right service team. CivicAI ensures your voice is heard and action is taken.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/report" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition duration-300 flex items-center gap-2">
            Report a Problem <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/track" className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold py-3 px-8 rounded-lg shadow-sm transition duration-300">
            Track Complaint
          </Link>
        </div>
      </section>

      {/* Stats / Features Section */}
      <section className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Easy Reporting</h3>
              <p className="text-slate-600">Just describe the issue and upload an image. We handle the rest.</p>
            </div>
            <div className="p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <Cpu className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">AI Powered</h3>
              <p className="text-slate-600">Our AI instantly categorizes, prioritizes, and routes your complaint.</p>
            </div>
            <div className="p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <BarChart3 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Real-time Dashboard</h3>
              <p className="text-slate-600">City officials can view analytics and manage resources efficiently.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
