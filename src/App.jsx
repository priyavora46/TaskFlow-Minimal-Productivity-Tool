import React, { useState, useEffect, useMemo } from 'react';
import { Download, Trash2 } from 'lucide-react';
import Stats from './components/Stats';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showConfetti, setShowConfetti] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Save tasks
  const saveTasks = async (updatedTasks) => {
    try {
      await window.storage.set('tasks', JSON.stringify(updatedTasks));
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  };

  // Load tasks
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const result = await window.storage.get('tasks');
        if (result?.value) {
          setTasks(JSON.parse(result.value));
        }
      } catch {
        console.log('Starting with empty task list');
      }
    };
    loadTasks();
  }, []);

  // Notifications permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then(permission => {
        setNotificationsEnabled(permission === 'granted');
      });
    } else if (Notification.permission === 'granted') {
      setNotificationsEnabled(true);
    }
  }, []);

  // Due date notifications
  useEffect(() => {
    if (!notificationsEnabled) return;

    const checkDueDates = () => {
      const today = new Date().toISOString().split('T')[0];

      tasks.forEach(task => {
        if (!task.completed && task.dueDate === today) {
          new Notification('Task Due Today!', {
            body: task.text
          });
        }
      });
    };

    checkDueDates();
    const interval = setInterval(checkDueDates, 3600000);
    return () => clearInterval(interval);
  }, [tasks, notificationsEnabled]);

  // Confetti when all tasks completed
  useEffect(() => {
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [tasks]);

  // Task handlers
  const handleAddTask = (task) => {
    const updated = [...tasks, task];
    setTasks(updated);
    saveTasks(updated);
  };

  const handleToggleTask = (id) => {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
    saveTasks(updated);
  };

  const handleDeleteTask = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    saveTasks(updated);
  };

  const handleEditTask = (id, text) => {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, text } : t
    );
    setTasks(updated);
    saveTasks(updated);
  };

  // Filtering
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  // Sorting
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.priority] - order[b.priority];
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return b.id - a.id;
  });

  // Export tasks
  const exportTasks = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Clear completed
  const clearCompleted = () => {
    const updated = tasks.filter(t => !t.completed);
    setTasks(updated);
    saveTasks(updated);
  };

  // Progress
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Confetti pieces
  const confettiPieces = useMemo(() =>
    [...Array(40)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: ['#6366f1', '#22c55e', '#f59e0b'][Math.floor(Math.random() * 3)]
    })), []
  );

  return (
    <div className="app-container">
      {showConfetti && (
        <div className="confetti-container">
          {confettiPieces.map(p => (
            <div
              key={p.id}
              className="confetti"
              style={{
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
                backgroundColor: p.color
              }}
            />
          ))}
        </div>
      )}

      <div className="app-header">
        <div className="header-controls">
          <button
            className="header-btn"
            onClick={exportTasks}
            disabled={tasks.length === 0}
            title="Export Tasks"
          >
            <Download size={20} />
          </button>

          <button
            className="header-btn"
            onClick={clearCompleted}
            disabled={!tasks.some(t => t.completed)}
            title="Clear Completed"
          >
            <Trash2 size={20} />
          </button>
        </div>

        <h1>TaskFlow – Minimal Productivity Tool</h1>
        <p>Stay organized and productive</p>
      </div>

      <div className="progress-section">
        <div className="progress-label">
          <span>Overall Progress</span>
          <span>{progress}% Complete</span>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Stats tasks={tasks} />
      <TaskForm onAddTask={handleAddTask} />
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterPriority={filterPriority}
        onFilterChange={setFilterPriority}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <TaskList
        tasks={sortedTasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
      />
    </div>
  );
}

export default App;
