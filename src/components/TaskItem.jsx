import React, { useState } from 'react';
import { Trash2, Edit2, Check, X, Calendar } from 'lucide-react';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim() === '') {
      alert('Task cannot be empty');
      return;
    }
    onEdit(task.id, editText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="checkbox-container">
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
        </div>

        <div className="task-details">
          {isEditing ? (
            <input
              type="text"
              className="task-edit-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              autoFocus
            />
          ) : (
            <p className={`task-text ${task.completed ? 'completed' : ''}`}>
              {task.text}
            </p>
          )}

          <div className="task-meta">
            <span className={`priority-badge priority-${task.priority}`}>
              {task.priority}
            </span>
            
            {task.dueDate && (
              <span className="due-date">
                <Calendar size={14} />
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>

        <div className="task-actions">
          {isEditing ? (
            <>
              <button className="action-btn save-btn" onClick={handleSave} title="Save">
                <Check size={18} />
              </button>
              <button className="action-btn cancel-btn" onClick={handleCancel} title="Cancel">
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <button 
                className="action-btn edit-btn" 
                onClick={() => setIsEditing(true)}
                title="Edit"
              >
                <Edit2 size={18} />
              </button>
              <button 
                className="action-btn delete-btn" 
                onClick={() => onDelete(task.id)}
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskItem;