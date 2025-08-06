import React from 'react';
import './STYLES/Navbar.css';
import proImg from '../assets/profile.png'

const Navbar = ({ setView }) => {
  return (
    <nav className="stu-navbar">
      <h2 className="logo">TNPC Dashboard</h2>
      <ul className="nav-links">
        <li onClick={() => setView('drives')}>Upcoming Drives</li>

        <li onClick={() => setView('applied')}>Applied Companies</li>
        <li onClick={() => setView('status')}>Selection Status</li>
        <li onClick={() => setView('profile')}>
            <div className='profile'>
                <img src={proImg} alt="" height="90%" width="90%"/>
            </div>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;
