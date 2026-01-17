import React, { useState } from 'react';
import { Plus } from 'lucide-react';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (taskText.trim() === '') {
      alert('Please enter a task');
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      priority: priority,
      dueDate: dueDate,
      createdAt: new Date().toISOString()
    };

    onAddTask(newTask);
    
    // Reset form
    setTaskText('');
    setPriority('medium');
    setDueDate('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="task-input">Task Description</label>
        <input
          id="task-input"
          type="text"
          className="task-input"
          placeholder="What do you need to do?"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="input-group">
          <label htmlFor="priority-select">Priority</label>
          <select
            id="priority-select"
            className="select-input"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="due-date">Due Date</label>
          <input
            id="due-date"
            type="date"
            className="date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className="add-button">
        <Plus size={20} />
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;