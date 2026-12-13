import { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import SearchFilter from './SearchFilter';

const API = import.meta.env.VITE_API_URL + '/tasks';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(API)
      .then(r => {
        if (!r.ok) {
          throw new Error(`HTTP error! status: ${r.status}`);
        }
        return r.json();
      })
      .then(d => {
        // Handle both {"success": true, "data": [...]} and raw array [...]
        const data = d.data || (d.success === true ? d : []);
        setTasks(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(e => {
        console.error('Task fetch error:', e);
        setError(e.message || 'Failed to load tasks');
        setLoading(false);
      });
  }, [filter, sort, search]);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  const handleCreate = async newTask => {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newTask) });
    if (!r.ok) throw new Error('Create failed');
    const c = await r.json();
    setTasks(prev => [c.data, ...prev]);
  };

  const handleToggle = async id => {
    const t = tasks.find(x => x._id === id);
    if (!t) return;
    await fetch(API + '/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ completed: !t.completed }) });
    setTasks(prev => prev.map(x => x._id === id ? { ...x, completed: !x.completed } : x));
  };

  const handleDelete = async id => {
    await fetch(API + '/' + id, { method: 'DELETE' });
    setTasks(prev => prev.filter(x => x._id !== id));
  };

  const handleUpdate = async (id, upd) => {
    await fetch(API + '/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(upd) });
    setTasks(prev => prev.map(x => x._id === id ? { ...x, ...upd } : x));
  };

  let f = tasks;
  if (filter !== 'all') f = f.filter(t => t.completed === (filter === 'completed'));
  if (search) {
    const s = search.toLowerCase();
    f = f.filter(t => t.title.toLowerCase().includes(s) || (t.description && t.description.toLowerCase().includes(s)));
  }
  if (sort === 'newest') f.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  else f.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '2rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 600, color: '#111827', margin: 0 }}>TaskFlow Dashboard</h1>
        <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>Manage your tasks efficiently</p>
      </header>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}><div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Total</div><div style={{ fontSize: '2rem', fontWeight: 600, color: '#111827' }}>{total}</div></div>
        <div style={{ background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}><div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Completed</div><div style={{ fontSize: '2rem', fontWeight: 600, color: '#22c55e' }}>{completed}</div></div>
        <div style={{ background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}><div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Pending</div><div style={{ fontSize: '2rem', fontWeight: 600, color: '#f87171' }}>{pending}</div></div>
      </div>
      <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} sort={sort} setSort={setSort} />
      <TaskForm onCreate={handleCreate} />
      {loading ? <p style={{ margin: '2rem auto', color: '#6b7280' }}>Loading tasks…</p> : error ? <p style={{ margin: '2rem auto', color: '#f87171' }}>Error: {error}</p> : tasks.length === 0 ? <p style={{ margin: '2rem auto', color: '#6b7280' }}>No tasks found.</p> : <TaskList tasks={f} onToggle={handleToggle} onDelete={handleDelete} onUpdate={handleUpdate} />}
    </div>
  );
};

export default Dashboard;