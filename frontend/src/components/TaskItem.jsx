import { useState } from 'react';

const TaskItem = ({ task, onToggleStatus, onDelete, onUpdateTitle }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editTitle.trim() !== '' && editTitle !== task.title) {
      onUpdateTitle(task.id, editTitle);
    } else {
      // Revert if empty
      setEditTitle(task.title);
    }
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input 
          type="checkbox" 
          checked={task.completed}
          onChange={() => onToggleStatus(task.id, !task.completed)} 
          className="task-checkbox"
        />
        {isEditing ? (
          <form onSubmit={handleEditSubmit} className="edit-form">
            <input 
              type="text" 
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="task-input edit-input"
              autoFocus
              onBlur={handleEditSubmit}
            />
          </form>
        ) : (
          <span 
            className="task-title" 
            onDoubleClick={() => setIsEditing(true)}
            title="Double click to edit"
          >
            {task.title}
          </span>
        )}
      </div>
      <div className="task-actions">
        {!isEditing && (
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setIsEditing(true)}
            style={{ marginRight: '5px' }}
          >
            Edit
          </button>
        )}
        <button 
          className="btn btn-danger btn-sm" 
          onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
