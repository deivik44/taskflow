import { useEffect, useState } from 'react';

const API = '/api/tasks';

async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setTasks(await request(filter === 'all' ? API : `${API}?status=${filter}`));
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [filter]);

  const run = async (fn) => {
    try { await fn(); setError(''); await load(); } catch (e) { setError(e.message); }
  };

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Please enter a task title');
    run(async () => {
      await request(API, { method: 'POST', body: JSON.stringify({ title, priority, dueDate }) });
      setTitle(''); setDueDate('');
    });
  };

  const toggle = (t) =>
    run(() => request(`${API}/${t._id}`, { method: 'PUT', body: JSON.stringify({ status: t.status === 'done' ? 'todo' : 'done' }) }));
  const remove = (t) => run(() => request(`${API}/${t._id}`, { method: 'DELETE' }));

  return (
    <main className="app">
      <h1>TaskFlow</h1>
      <p className="sub">Plan your day. Finish what matters.</p>

      <form onSubmit={add} className="form">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" maxLength={100} />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <button type="submit">Add task</button>
      </form>

      {error && <div className="error" role="alert">{error}</div>}

      <nav className="filters">
        {['all', 'todo', 'done'].map((f) => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'todo' ? 'To do' : 'Done'}
          </button>
        ))}
      </nav>

      {loading ? <p>Loading…</p> : tasks.length === 0 ? (
        <p className="empty">No tasks here yet. Add one above.</p>
      ) : (
        <ul className="list">
          {tasks.map((t) => (
            <li key={t._id} className={t.status === 'done' ? 'done' : ''}>
              <input type="checkbox" checked={t.status === 'done'} onChange={() => toggle(t)} aria-label={`Mark ${t.title} as done`} />
              <span className="title">{t.title}</span>
              <span className={`tag ${t.priority}`}>{t.priority}</span>
              {t.dueDate && <span className="due">Due {new Date(t.dueDate).toLocaleDateString()}</span>}
              <button className="del" onClick={() => remove(t)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
