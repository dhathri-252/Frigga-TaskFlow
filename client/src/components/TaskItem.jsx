import { useState } from 'react';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');

  const handleToggle = async () => {
    await onToggle(task._id);
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this task?')) await onDelete(task._id);
  };

  const handleSave = async () => {
    await onEdit(task._id, editTitle, editDesc);
    setEditing(false);
  };

  const handleCancel = () => setEditing(false);

  if (editing) {
    return (
      <div style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #e5e7eb', borderRadius: 6, background: '#fff' }}>
        <input value={editTitle} onChange={e => setEditTitle(e.target.value)} style={{ width: '100%', padding: '0.3rem', marginBottom: '0.3rem', borderRadius: 4, border: '1px solid #d1d5db' }} />
        <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)} style={{ width: '100%', padding: '0.3rem', marginBottom: '0.3rem', borderRadius: 4, border: '1px solid #d1d5db', resize: 'vertical', height: '60px' }} rows={2} />
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button onClick={handleSave} style={{ flex: 1, padding: '0.4rem', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Save</button>
          <button onClick={handleCancel} style={{ flex: 1, padding: '0.4rem', background: '#6b7280', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #e5e7eb', borderRadius: 6, background: task.completed ? '#f0fdf4' : '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ flex: 1, fontWeight: 500, marginRight: '1rem' }}>{task.title}</span>
        <span style={{ display: 'inline-flex', padding: '2px 6px', borderRadius: 4, background: task.completed ? '#4ade80' : '#f87171', color: '#fff', fontSize: '0.85rem', marginLeft: 4 }}>{task.completed ? 'Completed' : 'Pending'}</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={handleToggle} style={{ padding: '0.3rem 0.6rem', background: task.completed ? '#6b7280' : '#3b82f6', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
            {task.completed ? 'Undo' : 'Complete'}
          </button>
          <button onClick={handleDelete} style={{ padding: '0.3rem 0.6rem', background: '#f87171', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Delete</button>
          <button onClick={() => setEditing(true)} style={{ padding: '0.3rem 0.6rem', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Edit</button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;