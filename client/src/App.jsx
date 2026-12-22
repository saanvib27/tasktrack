import { useEffect, useState } from 'react';
import axios from 'axios';

const API = '/api/tasks';
const EMPTY = { title: '', description: '', dueDate: '' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    const { data } = await axios.get(API);
    setTasks(data);
  };

  // Runs an API action, reloads the list and shows any error
  const run = async (action) => {
    setBusy(true);
    setError('');
    try {
      await action();
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server. Check that it is running.');
    } finally {
      setBusy(false);
      setLoading(false);
    }
  };

  useEffect(() => { run(async () => {}); }, []);

  const resetForm = () => { setForm(EMPTY); setEditId(null); };
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required');
    run(async () => {
      if (editId) await axios.put(`${API}/${editId}`, form);
      else await axios.post(API, form);
      resetForm();
    });
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setForm({ title: task.title, description: task.description, dueDate: task.dueDate.slice(0, 10) });
    window.scrollTo(0, 0);
  };

  const toggle = (task) =>
    run(() => axios.put(`${API}/${task._id}`, { completed: !task.completed }));

  const remove = (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    run(async () => {
      await axios.delete(`${API}/${task._id}`);
      if (task._id === editId) resetForm();
    });
  };

  const visible = tasks.filter(
    (t) => filter === 'all' || t.completed === (filter === 'completed')
  );

  return (
    <main>
      <h1>TaskTrack</h1>

      <form onSubmit={submit}>
        <label>Title
          <input name="title" value={form.title} onChange={change} maxLength="100" required />
        </label>
        <label>Description
          <textarea name="description" value={form.description} onChange={change} maxLength="500" />
        </label>
        <label>Due date
          <input type="date" name="dueDate" value={form.dueDate} onChange={change} required />
        </label>
        <div className="actions">
          <button className="primary" disabled={busy}>{editId ? 'Save changes' : 'Add task'}</button>
          {editId && <button type="button" onClick={resetForm}>Cancel</button>}
        </div>
      </form>

      <nav className="actions" aria-label="Filter tasks">
        {['all', 'pending', 'completed'].map((f) => (
          <button key={f} className={filter === f ? 'primary' : ''} onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </nav>

      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p>Loading tasks…</p>}
      {!loading && !error && visible.length === 0 && <p>No tasks to show.</p>}

      <ul>
        {visible.map((task) => (
          <li key={task._id} className={task.completed ? 'done' : ''}>
            <h2>{task.title}</h2>
            {task.description && <p>{task.description}</p>}
            <small>
              Due {new Date(task.dueDate).toLocaleDateString(undefined, { timeZone: 'UTC' })},{' '}
              {task.completed ? 'completed' : 'pending'}
            </small>
            <div className="actions">
              <button disabled={busy} onClick={() => toggle(task)}>
                {task.completed ? 'Mark pending' : 'Mark completed'}
              </button>
              <button disabled={busy} onClick={() => startEdit(task)}>Edit</button>
              <button disabled={busy} onClick={() => remove(task)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
