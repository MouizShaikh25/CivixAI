import { useState, useEffect } from 'react';
import { getComplaints } from '../services/api';

function TrackIssuePage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const data = await getComplaints();
      setComplaints(data);
    } catch (error) {
      console.error("Failed to fetch complaints", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-yellow-100 text-yellow-800';
      case 'Assigned': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-purple-100 text-purple-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Public Complaints Board</h1>
      
      {loading ? (
        <p className="text-slate-600">Loading complaints...</p>
      ) : complaints.length === 0 ? (
        <p className="text-slate-600">No complaints found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map(complaint => (
            <div key={complaint.complaint_id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="text-sm font-mono text-slate-500">{complaint.complaint_id}</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(complaint.status)}`}>
                  {complaint.status}
                </span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{complaint.summary || complaint.description.substring(0, 50) + '...'}</h3>
              <p className="text-sm text-slate-600 mb-4 line-clamp-3">{complaint.description}</p>
              
              <div className="mt-auto pt-4 border-t border-slate-100 text-sm flex justify-between">
                <span className="text-slate-500 font-medium">{complaint.category || 'Uncategorized'}</span>
                <span className="text-slate-500">{new Date(complaint.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TrackIssuePage;
