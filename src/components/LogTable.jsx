const LogTable = ({ logs }) => {
  if (!logs || logs.length === 0) {
    return (
      <div className="empty-state">
        <p>No audit logs found.</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>User</th>
            <th>Role</th>
            <th>Action</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
              <td>{log.user?.name || 'Unknown'}</td>
              <td>
                <span
                  className={`badge ${
                    log.user?.role === 'ADMIN' ? 'badge-admin' : 'badge-user'
                  }`}
                >
                  {log.user?.role || '-'}
                </span>
              </td>
              <td>
                <span className="badge badge-action">{log.action}</span>
              </td>
              <td>{log.details || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LogTable;
