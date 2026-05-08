import React from 'react';
import { Link } from 'react-router-dom';

export default function ClientDemo() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Project Alpha Dashboard</h2>
          <p className="mt-2 text-slate-600">Draft preview for Client X review.</p>
        </div>
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-900 underline">
          &larr; Back to RPD Portal
        </Link>
      </div>

      {/* The actual demo content you are building for them goes here */}
      <div className="bg-white p-12 border border-slate-200 rounded-xl shadow-sm text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
          <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
          </svg>
        </div>
        <h3 className="text-xl font-medium text-slate-900">Demo Components Load Here</h3>
        <p className="mt-2 text-slate-500">This is where your single-file JSX will render for the client.</p>
      </div>
    </div>
  );
}