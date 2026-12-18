import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          Immutable Audit Log
        </Link>

        {user && (
          <div className="navbar-links">
            <span>
              {user.name}{' '}
              <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>
                {user.role}
              </span>
            </span>
            <Link to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}>
              Dashboard
            </Link>
            <button className="btn btn-secondary" onClick={handleLogout} style={{ padding: '6px 14px' }}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
