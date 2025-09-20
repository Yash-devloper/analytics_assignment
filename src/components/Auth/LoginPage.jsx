import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../UI/Input';
import Button from '../UI/Button';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './LoginPage.css';

const LoginPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      toast.success('Login successful! Redirecting to dashboard...', {
        position: "top-center",
        autoClose: 2000,
      });
      setTimeout(() => {
        navigate('/dashboard');
      }, 2200);
    } catch (err) {
      setError('Failed to log in. Please check your credentials.');
    }
  };

  return (
    <div className="login-container">
      <ToastContainer />
      <h2>Login</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit">Login</Button>
      </form>
      <div style={{ marginTop: '18px', textAlign: 'center' }}>
        <span style={{ color: '#4b5563', fontSize: '1rem' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#2355e6', fontWeight: 600, textDecoration: 'underline' }}>
            Sign up
          </Link>
        </span>
      </div>
    </div>
  );
};

export default LoginPage;