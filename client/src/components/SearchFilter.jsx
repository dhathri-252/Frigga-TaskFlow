const SearchFilter = ({ search, setSearch, filter, setFilter, sort, setSort }) => {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <input
        type='text'
        placeholder='Search tasks...'
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: '0.5rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', width: '300px', fontSize: '0.95rem' }}
      />
      <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
        <button onClick={() => setFilter('all')} style={{ padding: '0.4rem 0.8rem', background: filter === 'all' ? '#aa3bff' : '#e5e7eb', color: filter === 'all' ? '#fff' : '#111827', border: 'none', borderRadius: 4, cursor: 'pointer' }}>All</button>
        <button onClick={() => setFilter('pending')} style={{ padding: '0.4rem 0.8rem', background: filter === 'pending' ? '#aa3bff' : '#e5e7eb', color: filter === 'pending' ? '#fff' : '#111827', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Pending</button>
        <button onClick={() => setFilter('completed')} style={{ padding: '0.4rem 0.8rem', background: filter === 'completed' ? '#aa3bff' : '#e5e7eb', color: filter === 'completed' ? '#fff' : '#111827', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Completed</button>
      </div>
      <div style={{ marginLeft: '1rem', display: 'flex', gap: '0.5rem' }}>
        <button onClick={() => setSort('newest')} style={{ padding: '0.4rem 0.8rem', background: sort === 'newest' ? '#aa3bff' : '#e5e7eb', color: sort === 'newest' ? '#fff' : '#111827', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Newest</button>
        <button onClick={() => setSort('oldest')} style={{ padding: '0.4rem 0.8rem', background: sort === 'oldest' ? '#aa3bff' : '#e5e7eb', color: sort === 'oldest' ? '#fff' : '#111827', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Oldest</button>
      </div>
    </div>
  );
};

export default SearchFilter;