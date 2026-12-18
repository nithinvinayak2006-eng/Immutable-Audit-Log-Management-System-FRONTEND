import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import LogTable from '../components/LogTable';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    userId: '',
    action: '',
    startDate: '',
    endDate: '',
  });

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.userId) params.userId = filters.userId;
      if (filters.action) params.action = filters.action;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;

      const { data } = await API.get('/audit', { params });
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    fetchLogs();
  };

  const handleClearFilters = () => {
    setFilters({ userId: '', action: '', startDate: '', endDate: '' });
    // fetch after state update
    setTimeout(() => {
      API.get('/audit').then(({ data }) => setLogs(data));
    }, 0);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name} (ADMIN)</p>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: 16, fontSize: 18 }}>Global Audit Logs</h2>
          <p style={{ marginBottom: 16, color: '#64748b', fontSize: 14 }}>
            View and filter all system audit logs. Logs are immutable and cannot be modified or deleted.
          </p>

          {/* Filters */}
          <form className="filters" onSubmit={handleApplyFilters}>
            <div className="form-group">
              <label>User ID</label>
              <input
                type="text"
                name="userId"
                value={filters.userId}
                onChange={handleFilterChange}
                placeholder="MongoDB ObjectId"
              />
            </div>

            <div className="form-group">
              <label>Action Type</label>
              <select name="action" value={filters.action} onChange={handleFilterChange}>
                <option value="">All Actions</option>
                <option value="LOGIN">LOGIN</option>
                <option value="LOGOUT">LOGOUT</option>
                <option value="REGISTER">REGISTER</option>
                <option value="CREATE_ITEM">CREATE_ITEM</option>
                <option value="UPDATE_ITEM">UPDATE_ITEM</option>
              </select>
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Apply Filters
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleClearFilters}>
              Clear
            </button>
          </form>

          {loading ? (
            <p>Loading logs...</p>
          ) : (
            <>
              <p style={{ marginBottom: 12, fontSize: 14, color: '#64748b' }}>
                Showing {logs.length} log{logs.length !== 1 ? 's' : ''}
              </p>
              <LogTable logs={logs} />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
