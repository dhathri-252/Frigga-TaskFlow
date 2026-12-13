import { useState } from 'react';

const TaskForm = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({ title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <form style={{ marginBottom: '1.5rem' }} onSubmit={handleSubmit}>
      <input
        placeholder='Title (required)'
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: 4, border: '1px solid #ccc' }}
      />
      <textarea
        placeholder='Description (optional)'
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: 4, border: '1px solid #ccc', resize: 'vertical' }}
        rows={3}
      />
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type='submit' style={{ padding: '0.5rem 1rem', background: '#aa3bff', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Add Task</button>
        <button type='button' onClick={() => { }} style={{ padding: '0.5rem 1rem', background: '#6b7280', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Cancel</button>
      </div>
    </form>
  );
};

export default TaskForm;