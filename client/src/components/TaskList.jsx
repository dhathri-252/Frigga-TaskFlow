import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onUpdate }) => {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {tasks.map(t => (
        <TaskItem key={t._id} task={t} onToggle={onToggle} onDelete={onDelete} onEdit={(id, title, description) => onUpdate(id, { title, description })} />
      ))}
    </div>
  );
};

export default TaskList;