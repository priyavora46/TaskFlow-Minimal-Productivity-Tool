import React from 'react';

function Stats({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="stats-container">
      <div className="stat-item">
        <span className="stat-number total">{totalTasks}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-item">
        <span className="stat-number completed">{completedTasks}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat-item">
        <span className="stat-number pending">{pendingTasks}</span>
        <span className="stat-label">Pending</span>
      </div>
    </div>
  );
}

export default Stats;