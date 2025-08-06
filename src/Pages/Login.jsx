import React, { useState } from 'react';
import { FaUserGraduate, FaLock } from 'react-icons/fa';
import { Link,useNavigate } from 'react-router-dom';
import './STYLES/Auth.css';

function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("")
  let navigate=useNavigate()

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Training & Placement Cell Portal</h2>
        <form onSubmit={()=>navigate("/dashboard")}>
          <div className="input-group">
            <FaUserGraduate className="icon" />
            <input type="text" placeholder="University Email"  required />
          </div>
          <div className="input-group">
            <FaLock className="icon" />
            <input type="password" placeholder="Password" required />
          </div>
          <button type="submit" className="auth-button" >Login</button>
        </form>
        <p className="switch-link">
          Don't have an account? <Link to="/register">Register Here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;