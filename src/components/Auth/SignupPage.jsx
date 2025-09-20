import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../UI/Input';
import Button from '../UI/Button';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './SignupPage.css';

const SignupPage = () => {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    try {
      await signup(name, email, password);
      toast.success('Signup successful! Redirecting to dashboard...', {
        position: "top-center",
        autoClose: 2000,
      });
      setTimeout(() => {
        navigate('/');
      }, 2200);
    } catch (err) {
      setError(err.message || 'Failed to sign up. Please try again.');
    }
  };

  return (
    <div className="signup-container">
      <ToastContainer />
      <h2>Create Account</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="input-container" style={{ position: 'relative' }}>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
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
        <div className="input-container" style={{ position: 'relative' }}>
          <Input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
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
        <Button type="submit">Sign Up</Button>
      </form>
      <div style={{ marginTop: '18px', textAlign: 'center' }}>
        <span style={{ color: '#4b5563', fontSize: '1rem' }}>
          Already have an account?{' '}
          <Link to="/" style={{ color: '#2355e6', fontWeight: 600, textDecoration: 'underline' }}>
            Login
          </Link>
        </span>
      </div>
    </div>
  );
};

export default SignupPage;