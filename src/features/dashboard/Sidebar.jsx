import React from 'react';
import { FaHome, FaTasks, FaFlagCheckered, FaFileUpload, FaBell, FaNetworkWired, FaTools, FaCode } from 'react-icons/fa';
import './Sidebar.css';

export default function Sidebar({ profile, activePanel, setActivePanel }) {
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
    <nav className="sidebar">
      <div className="sidebar-header">
        <span className="brand-name">🎬 FCC The Gurukul</span>
      </div>
      <ul className="sidebar-links">
        <li>
          <button
            onClick={() => setActivePanel(null)}
            className={`sidebar-link ${activePanel === null ? 'active' : ''}`}
          >
            <FaHome />
            <span>Home</span>
          </button>
        </li>
        {links.map(({ key, label, icon }) => (
          <li key={key}>
            <button
              onClick={() => setActivePanel(key)}
              className={`sidebar-link ${activePanel === key ? 'active' : ''}`}
            >
              {icon}
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
