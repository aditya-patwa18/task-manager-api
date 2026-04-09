import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './styles/index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // all, active, completed

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      if (res.success) {
        setTasks(res.data);
      }
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks. Check API connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (title) => {
    try {
      const res = await createTask({ title });
      if (res.success) {
        setTasks([res.data, ...tasks]);
      }
    } catch (err) {
      throw err;
    }
  };

  const handleToggleStatus = async (id, completed) => {
    const previousTasks = [...tasks];
    setTasks(tasks.map(t => t.id === id ? { ...t, completed } : t));

    try {
      await updateTask(id, { completed });
    } catch (err) {
      setTasks(previousTasks);
      setError(err.response?.data?.message || 'Failed to update task.');
    }
  };

  const handleUpdateTitle = async (id, title) => {
    const previousTasks = [...tasks];
    setTasks(tasks.map(t => t.id === id ? { ...t, title } : t));

    try {
      await updateTask(id, { title });
    } catch (err) {
      setTasks(previousTasks);
      setError(err.response?.data?.message || 'Failed to update task title.');
    }
  };

  const handleDeleteTask = async (id) => {
    const previousTasks = [...tasks];
    setTasks(tasks.filter(t => t.id !== id));

    try {
      await deleteTask(id);
    } catch (err) {
      setTasks(previousTasks);
      setError(err.response?.data?.message || 'Failed to delete task.');
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Manager</h1>
        <p>
          {tasks.length > 0 ? `${completedCount} of ${tasks.length} tasks completed` : 'Get started by adding a task'}
        </p>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <main>
        <TaskForm onAddTask={handleAddTask} />
        
        {tasks.length > 0 && (
          <div className="filters">
            <button 
              className={`btn btn-sm ${filter === 'all' ? 'active-filter' : 'btn-secondary'}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`btn btn-sm ${filter === 'active' ? 'active-filter' : 'btn-secondary'}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button 
              className={`btn btn-sm ${filter === 'completed' ? 'active-filter' : 'btn-secondary'}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading">
            Loading tasks...
          </div>
        ) : (
          <TaskList 
            tasks={filteredTasks} 
            onToggleStatus={handleToggleStatus} 
            onDelete={handleDeleteTask} 
            onUpdateTitle={handleUpdateTitle}
          />
        )}
      </main>
    </div>
  );
}

export default App;
