import React, { useState } from 'react';
import { FaUserGraduate, FaLock, FaEnvelope } from 'react-icons/fa';
import { Link,useNavigate } from 'react-router-dom';
import './STYLES/Auth.css';

function Register(){
  const [email, setEmail] = useState('');
  const [name,setName] = useState('');
  const [password,setPassword] = useState('null');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault();

    const pattern = /^[0-9]{4}[a-z]{2}[0-9]{6}@mallareddyuniversity\.ac\.in$/;

    if (!pattern.test(email)) {
      setError('Email must be in the format: 2401cs290560@mallareddyuniversity.ac.in');
    } else {
      setError('');
      alert('Registration Successful✨');
      navigate("/dashboard");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Register for T&P Portal</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <FaUserGraduate className="icon" />
            <input type="text" placeholder="Full Name" 
            value={name} 
            onChange={(e)=>setName(e.target.value)} required />
          </div>

          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="University Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

          <div className="input-group">
            <FaLock className="icon" />
            <input type="password" placeholder="Create Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="auth-button">Register</button>
        </form>
        <p className="switch-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;