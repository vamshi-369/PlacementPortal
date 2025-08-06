import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Profile from '../components/Profile';
import AppliedCompanies from '../components/AppliedCompanies';
import SelectionStatus from '../components/SelectionStatus';
import UpcomingDrives from '../components/UpcomingDrives';

const Dashboard = () => {
  const [view, setView] = useState('profile');


  return (
    <div>
      <Navbar setView={setView} />
      <div className="dashboard-container">
        {view === 'applied' && <AppliedCompanies  />}
        {view === 'drives' && <UpcomingDrives />}
        {view === 'status' && <SelectionStatus/>}
        {view === 'profile' && <Profile />}
      </div>
    </div>
  );
};

export default Dashboard;
