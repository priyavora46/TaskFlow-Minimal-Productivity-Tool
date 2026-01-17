import React from 'react';
import TaskItem from './TaskItem';
import { ListTodo } from 'lucide-react';

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list">
        <div className="empty-state">
          <ListTodo size={64} className="empty-state-icon" />
          <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
            No tasks yet
          </p>
          <p style={{ fontSize: '14px' }}>
            Add your first task to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TaskList;