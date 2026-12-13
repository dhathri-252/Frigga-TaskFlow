import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onUpdate }) => {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {tasks.map(t => (
        <TaskItem key={t._id} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  );
};

export default TaskList;