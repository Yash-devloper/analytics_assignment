import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './DashboardHeader.css';

const DashboardHeader = () => {
  const { theme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/signup', { replace: true });
  };

  return (
    <header className="dashboard-header">
      <div className="dashboard-logo-title">
        <div className="dashboard-logo">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <circle cx="19" cy="19" r="19" fill="#4f8cff"/>
            <text x="50%" y="55%" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold" dy=".3em">AD</text>
          </svg>
        </div>
        <span className="dashboard-title">Analytical Dashboard</span>
      </div>
      <nav className="dashboard-nav">
        <ul>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/support">Support</Link></li>
          <li><Link to="/settings">Settings</Link></li>
          <li>
            <button
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(90deg, #e53e3e 0%, #ff6b6b 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 18px',
                fontWeight: 600,
                cursor: 'pointer',
                marginLeft: '12px',
                fontSize: '1.08rem',
                transition: 'background 0.18s'
              }}
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default DashboardHeader;