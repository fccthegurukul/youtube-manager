import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import './MyTasks.css';

export default function MyTasks({ profile }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTasks() {
      if (!profile) return;
      setLoading(true);
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('assigned_to', profile.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching tasks:', error);
      } else {
        setTasks(data);
      }
      setLoading(false);
    }

    fetchTasks();
  }, [profile]);

  if (loading) {
    return <div className="my-tasks-loading">Loading your tasks...</div>;
  }

  return (
    <div className="my-tasks">
      <h3>My Active Tasks</h3>
      {tasks.length === 0 ? (
        <p>You have no active tasks.</p>
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id} className="task-item">
              <span className="task-title">{task.title}</span>
              <span className="task-status">In Progress</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
