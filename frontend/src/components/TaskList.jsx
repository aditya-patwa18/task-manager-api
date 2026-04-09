import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggleStatus, onDelete, onUpdateTitle }) => {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <p>No tasks found. Add a task to get started.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggleStatus={onToggleStatus} 
          onDelete={onDelete} 
          onUpdateTitle={onUpdateTitle}
        />
      ))}
    </ul>
  );
};

export default TaskList;
