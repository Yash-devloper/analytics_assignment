import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../UI/Input';
import Button from '../UI/Button';
import DashboardHeader from '../Dashboard/DashboardHeader';
import { useNavigate } from 'react-router-dom';
import { updatePassword } from 'firebase/auth';
import './ProfilePage.css';
import { useTheme } from '../../context/ThemeContext';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.displayName || user.name || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handlePasswordChange = async () => {
    setMessage('');
    setSuccess(false);
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      return;
    }
    try {
      await updatePassword(user, password);
      setSuccess(true);
      setMessage('Password changed successfully! Logging out...');
      setPassword('');
      setConfirmPassword('');
      setTimeout(async () => {
        await logout();
        navigate('/', { replace: true });
      }, 1500); // Show message for 1.5 seconds before logout
    } catch (error) {
      if (error.code === 'auth/requires-recent-login') {
        setMessage('Please log out and log in again to change your password.');
      } else {
        setMessage(error.message || 'Failed to change password.');
      }
      setSuccess(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div style={{ minHeight: '100vh', background: theme }}>
      <DashboardHeader />
      <div className="profile-page-fullwidth-centered">
        <h2>User Profile</h2>
        <div className="user-info-fullwidth">
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>
        <h3>Change Password</h3>
        <div className="input-container" style={{ position: 'relative', maxWidth: 400 }}>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            onClick={() => setShowPassword((prev) => !prev)}
            style={{
              position: 'absolute',
              right: 12,
              top: 18,
              cursor: 'pointer',
              color: '#2355e6',
              fontSize: '1.1rem'
            }}
            title={showPassword ? "Hide Password" : "Show Password"}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        <div className="input-container" style={{ position: 'relative', maxWidth: 400 }}>
          <Input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <span
            onClick={() => setShowConfirm((prev) => !prev)}
            style={{
              position: 'absolute',
              right: 12,
              top: 18,
              cursor: 'pointer',
              color: '#2355e6',
              fontSize: '1.1rem'
            }}
            title={showConfirm ? "Hide Password" : "Show Password"}
          >
            {showConfirm ? "🙈" : "👁️"}
          </span>
        </div>
        <div style={{ maxWidth: 400, width: '100%' }}>
          <Button onClick={handlePasswordChange}>Change Password</Button>
          {message && (
            <p className={success ? 'success' : 'error'}>{message}</p>
          )}
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;