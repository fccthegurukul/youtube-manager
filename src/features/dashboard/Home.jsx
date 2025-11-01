import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import QuickActions from './QuickActions';
import MyTasks from './MyTasks';
import './Home.css';

export default function Home({ profile, setActivePanel }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [completedTasks, setCompletedTasks] = useState(new Set());
  const [visibleCount, setVisibleCount] = useState(10); // Start with fewer tasks visible

  const statusOptions = ['assigned', 'recorded', 'editing', 'uploading', 'published'];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');

      const { data: statusData, error: statusError } = await supabase
        .from('task_status_tracking')
        .select(`
          task_id,
          current_stage,
          updated_at,
          tasks (
            id,
            title,
            assigned_to,
            assigned_user:profiles (
              id,
              name,
              avatar_url
            )
          )
        `)
        .order('updated_at', { ascending: false });

      if (statusError) {
        console.error('Fetch error:', statusError);
        setError('Failed to load recent activity');
        setLoading(false);
        return;
      }

      const sortedData = [...statusData].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
      setData(sortedData);
      setLoading(false);
    };

    fetchData();
  }, []);

  const groupedByDate = data.slice(0, visibleCount).reduce((acc, record) => {
    const date = new Date(record.updated_at).toLocaleDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(record);
    return acc;
  }, {});

  const handleAnimationEnd = (taskId) => {
    setCompletedTasks((prev) => new Set([...prev, taskId]));
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  if (loading) return <p className="loading">⏳ Loading dashboard...</p>;
  if (error) return <p className="error">⚠️ {error}</p>;

  return (
    <div className="home-dashboard">
      <div className="dashboard-grid">
        <div className="main-column">
          <QuickActions setActivePanel={setActivePanel} />
          <MyTasks profile={profile} />
        </div>
        <div className="side-column">
          <div className="recent-activity">
            <h3>Recent Activity</h3>
            {Object.entries(groupedByDate).map(([date, records]) => (
              <div key={date} className="date-section">
                <h4>{date}</h4>
                {records.map((item) => {
                  const assignedUser = item.tasks?.assigned_user;
                  const isCompleted = item.current_stage === 'published';
                  const showAnimation = isCompleted && !completedTasks.has(item.task_id);

                  return (
                    <div className={`task-card-small ${isCompleted ? 'task-completed' : ''}`} key={item.task_id}>
                      <img
                        src={assignedUser?.avatar_url || 'default-avatar.png'}
                        alt={assignedUser?.name || 'Member'}
                        className="avatar-small"
                      />
                      <div className="task-details-small">
                        <p><strong>{item.tasks?.title || 'Untitled Task'}</strong></p>
                        <p>{assignedUser?.name || 'Unknown'} updated to "{item.current_stage}"</p>
                      </div>
                      {showAnimation && (
                        <span
                          className="completion-icon-small"
                          onAnimationEnd={() => handleAnimationEnd(item.task_id)}
                        >
                          🎉
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
            {visibleCount < data.length && (
              <button className="load-more-btn" onClick={loadMore}>
                Load More
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}