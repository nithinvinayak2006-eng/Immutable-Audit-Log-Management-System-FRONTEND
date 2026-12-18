import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import LogTable from '../components/LogTable';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const UserDashboard = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const fetchLogs = async () => {
    try {
      const { data } = await API.get('/audit');
      setLogs(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchItems = async () => {
    try {
      const { data } = await API.get('/items');
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await Promise.all([fetchLogs(), fetchItems()]);
      setLoading(false);
    };
    load();
  }, []);

  const handleCreateItem = async (e) => {
    e.preventDefault();
    try {
      await API.post('/items', { title, description });
      setTitle('');
      setDescription('');
      setMessage('Item created successfully (audit log generated)');
      await Promise.all([fetchLogs(), fetchItems()]);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create item');
    }
  };

  const handleUpdateItem = async (id) => {
    const newTitle = prompt('Enter new title:');
    if (!newTitle) return;

    try {
      await API.put(`/items/${id}`, { title: newTitle });
      setMessage('Item updated successfully (audit log generated)');
      await Promise.all([fetchLogs(), fetchItems()]);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update item');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>User Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>

        {message && (
          <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        {/* Demo Create / Update Actions */}
        <div className="card">
          <h2 style={{ marginBottom: 16, fontSize: 18 }}>Demo Actions (Generate Audit Logs)</h2>
          <p style={{ marginBottom: 16, color: '#64748b', fontSize: 14 }}>
            Creating or updating an item will automatically generate an immutable audit log entry.
          </p>

          <form onSubmit={handleCreateItem} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
            <div className="form-group" style={{ flex: 1, minWidth: 200 }}>
              <input
                type="text"
                placeholder="Item title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group" style={{ flex: 1, minWidth: 200 }}>
              <input
                type="text"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Create Item
            </button>
          </form>

          {items.length > 0 && (
            <div>
              <h3 style={{ fontSize: 15, marginBottom: 10 }}>Your Items</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.title}</td>
                      <td>{item.description || '-'}</td>
                      <td>
                        <button
                          className="btn btn-secondary"
                          style={{ padding: '4px 10px', fontSize: 13 }}
                          onClick={() => handleUpdateItem(item.id)}
                        >
                          Update
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Own Activity Logs */}
        <div className="card">
          <h2 style={{ marginBottom: 16, fontSize: 18 }}>My Activity Logs (Read-only)</h2>
          <p style={{ marginBottom: 16, color: '#64748b', fontSize: 14 }}>
            These logs are immutable. They cannot be edited or deleted.
          </p>
          {loading ? <p>Loading logs...</p> : <LogTable logs={logs} />}
        </div>
      </div>
    </>
  );
};

export default UserDashboard;
