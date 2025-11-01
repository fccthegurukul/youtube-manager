import React from 'react';
import { FaPlus, FaUpload } from 'react-icons/fa';
import './QuickActions.css';

export default function QuickActions({ setActivePanel }) {
  return (
    <div className="quick-actions">
      <h3>Quick Actions</h3>
      <div className="actions-grid">
        <button className="action-button" onClick={() => setActivePanel('tasks')}>
          <FaPlus />
          <span>Assign a New Task</span>
        </button>
        <button className="action-button" onClick={() => setActivePanel('fileUpload')}>
          <FaUpload />
          <span>Upload a File</span>
        </button>
      </div>
    </div>
  );
}
