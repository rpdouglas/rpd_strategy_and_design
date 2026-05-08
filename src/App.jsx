import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ClientDemo from './demos/ClientDemo';

// Your Main Consulting Landing Page
const LandingPage = () => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 bg-slate-50">
    <div className="max-w-3xl text-center">
      <h1 className="text-5xl font-bold text-slate-900 tracking-tight">RPD Strategy & Design</h1>
      <p className="mt-6 text-xl text-slate-600">
        Expert management consulting and bespoke digital solutions.
      </p>
      
      <div className="mt-12 p-8 bg-white rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">Active Client Portals</h2>
        <div className="flex justify-center gap-4">
          <Link 
            to="/demo/client-x" 
            className="px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            View Client Demo X
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        {/* Global Navigation */}
        <nav className="p-6 border-b border-slate-200 bg-white flex justify-between items-center">
          <Link to="/" className="font-bold text-xl tracking-wide">RPD.</Link>
          <div className="space-x-6 text-sm font-medium">
            <Link to="/" className="text-slate-600 hover:text-slate-900">Services</Link>
            <a href="mailto:ryan@example.com" className="bg-slate-900 text-white px-5 py-2.5 rounded-md hover:bg-slate-800 transition-colors">
              Contact
            </a>
          </div>
        </nav>

        {/* Dynamic Page Content */}
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/demo/client-x" element={<ClientDemo />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}