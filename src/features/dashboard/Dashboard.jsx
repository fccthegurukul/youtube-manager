import React, { useState } from 'react';
import { FaHome, FaTasks, FaFlagCheckered, FaFileUpload, FaBell, FaNetworkWired, FaTools, FaCode } from 'react-icons/fa';
import Navbar from './Navbar';
import Tasks from '../tasks/Tasks';
import Milestones from '../tasks/Milestones';
import NetworkPage from '../network/NetworkPage';
import FileUpload from '../admin/FileUpload';
import Alerts from '../admin/Alerts';
import Home from './Home';
import ProMember from '../user/ProMember';
import ScriptHub from '../admin/ScriptHub';
import ScriptAdmin from '../admin/ScriptAdmin';
import Sidebar from './Sidebar';
import './Dashboard.css';

export default function Dashboard({ profile }) {
  const [activePanel, setActivePanel] = useState(null);

  if (!profile) return <p>Loading profile...</p>;

  const adminLinks = [
    { key: 'fileUpload', label: 'Admin Panel', icon: <FaFileUpload /> },
    { key: 'milestones', label: 'Goals', icon: <FaFlagCheckered /> },
    { key: 'alerts', label: 'Alerts', icon: <FaBell /> },
    { key: 'networkpage', label: 'Network Page', icon: <FaNetworkWired /> },
    { key: 'scriptadmin', label: 'Script Admin', icon: <FaCode /> },
  ];

  const proMemberLinks = [
    { key: 'promember', label: 'Content Space', icon: <FaTools /> },
    { key: 'scripthub', label: 'Script Hub', icon: <FaCode /> },
    { key: 'networkpage', label: 'Network Page', icon: <FaNetworkWired /> },
  ];

  const memberLinks = [
    { key: 'tasks', label: 'My Tasks', icon: <FaTasks /> },
    { key: 'milestones', label: 'Milestones', icon: <FaFlagCheckered /> },
    { key: 'networkpage', label: 'Network Page', icon: <FaNetworkWired /> },
  ];

  const links =
    profile.role === 'admin'
      ? adminLinks
      : profile.role === 'promember'
      ? proMemberLinks
      : memberLinks;

  return (
    <div className="dashboard-layout">
      <Sidebar profile={profile} activePanel={activePanel} setActivePanel={setActivePanel} />
      <div className="main-content">
        <Navbar profile={profile} />
        <div className="welcome-section">
          <h2>👋 Welcome, <span>{profile.name}</span>!</h2>
        </div>

        <div className="panels-container">
          {activePanel === null && <Home profile={profile} />}
          {activePanel === 'fileUpload' && <FileUpload />}
          {activePanel === 'milestones' && <Milestones />}
          {activePanel === 'alerts' && <Alerts />}
          {activePanel === 'networkpage' && <NetworkPage />}
          {activePanel === 'tasks' && <Tasks profile={profile} />}
          {activePanel === 'promember' && <Promember profile={profile} />}
          {activePanel === 'scripthub' && <ScriptHub profile={profile} />}
          {activePanel === 'scriptadmin' && <ScriptAdmin profile={profile} />}
        </div>

        <nav className="bottom-nav">
          <button
            onClick={() => setActivePanel(null)}
            className={`nav-item ${activePanel === null ? 'active' : ''}`}
          >
            <FaHome />
            <span>Home</span>
          </button>
          {links.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => setActivePanel(key)}
              className={`nav-item ${activePanel === key ? 'active' : ''}`}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
