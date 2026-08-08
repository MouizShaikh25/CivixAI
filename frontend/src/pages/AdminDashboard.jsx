import { useState, useEffect, useMemo } from 'react';
import { getComplaints, updateComplaintStatus } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Filter, Search } from 'lucide-react';

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getComplaints();
      setComplaints(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaintStatus(id, newStatus, null);
      fetchData();
    } catch (error) {
      console.error(error);
      alert('Failed to update status');
    }
  };

  const filteredComplaints = useMemo(() => {
    return complaints.filter(c => {
      const matchesSearch = c.complaint_id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            (c.summary && c.summary.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = categoryFilter ? c.category === categoryFilter : true;
      return matchesSearch && matchesCategory;
    });
  }, [complaints, searchTerm, categoryFilter]);

  const stats = useMemo(() => {
    const total = complaints.length;
    const open = complaints.filter(c => c.status === 'Open').length;
    const critical = complaints.filter(c => c.priority === 'Critical').length;
    const resolved = complaints.filter(c => c.status === 'Resolved').length;
    return { total, open, critical, resolved };
  }, [complaints]);

  const categoryData = useMemo(() => {
    const counts = {};
    complaints.forEach(c => {
      if (c.category) {
        counts[c.category] = (counts[c.category] || 0) + 1;
      }
    });
    return Object.keys(counts).map(key => ({ name: key, count: counts[key] }));
  }, [complaints]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Total Complaints</p>
          <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Open</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.open}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Critical Priority</p>
          <p className="text-3xl font-bold text-red-600">{stats.critical}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Resolved</p>
          <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-8 h-80">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Complaints by Category</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search ID or summary..."
              className="pl-9 pr-4 py-2 w-full border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="h-4 w-4 text-slate-500" />
            <select
              className="border border-slate-300 rounded-md py-2 px-3 text-sm focus:ring-blue-500 focus:border-blue-500"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Road">Road</option>
              <option value="Water">Water</option>
              <option value="Waste">Waste</option>
              <option value="Electricity">Electricity</option>
              <option value="Drainage">Drainage</option>
              <option value="Safety">Safety</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-100 text-slate-700 font-medium">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Summary</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr><td colSpan="6" className="text-center py-4">Loading...</td></tr>
              ) : filteredComplaints.map(complaint => (
                <tr key={complaint.complaint_id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono font-medium text-slate-900">{complaint.complaint_id}</td>
                  <td className="px-6 py-4 max-w-xs truncate" title={complaint.summary}>{complaint.summary || 'N/A'}</td>
                  <td className="px-6 py-4">{complaint.category || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      complaint.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                      complaint.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                      complaint.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {complaint.priority || 'Low'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={complaint.status}
                      onChange={(e) => handleStatusChange(complaint.complaint_id, e.target.value)}
                      className="border border-slate-300 rounded text-xs py-1 px-2 focus:ring-blue-500"
                    >
                      <option value="Open">Open</option>
                      <option value="Assigned">Assigned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer">
                    View
                  </td>
                </tr>
              ))}
              {!loading && filteredComplaints.length === 0 && (
                <tr><td colSpan="6" className="text-center py-4 text-slate-500">No complaints found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
