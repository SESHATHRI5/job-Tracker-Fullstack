import { useEffect, useState } from 'react';

const API = 'http://localhost:8080/api/applications';
const demo = [
  { id: 1, company: 'Example Startup', role: 'Junior Java Developer', status: 'Applied', appliedDate: '2026-12-25', notes: 'Resume sent' },
  { id: 2, company: 'Example IT Services', role: 'Software Trainee', status: 'Interview', appliedDate: '2026-12-24', notes: 'Prepare Java + SQL' }
];

export default function App() {
  const [items, setItems] = useState(demo);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ company: '', role: '', status: 'Applied', appliedDate: '', notes: '' });
  const [online, setOnline] = useState(false);

  useEffect(() => {
    fetch(API).then(r => r.ok ? r.json() : Promise.reject())
      .then(data => { setItems(data); setOnline(true); })
      .catch(() => setOnline(false));
  }, []);

  async function addApplication(e) {
    e.preventDefault();
    if (online) {
      const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const saved = await res.json();
      setItems(prev => [...prev, saved]);
    } else {
      setItems(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setForm({ company: '', role: '', status: 'Applied', appliedDate: '', notes: '' });
  }

  async function remove(id) {
    if (online) await fetch(`${API}/${id}`, { method: 'DELETE' });
    setItems(prev => prev.filter(item => item.id !== id));
  }

  const visible = filter === 'All' ? items : items.filter(i => i.status === filter);

  return (
    <main className="page">
      <header>
        <h1>Job Tracker</h1>
        <p>Spring Boot + React full-stack project {online ? '• Backend connected' : '• Demo mode'}</p>
      </header>

      <form className="card form" onSubmit={addApplication}>
        <input required placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
        <input required placeholder="Role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          <option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option>
        </select>
        <input type="date" value={form.appliedDate} onChange={e => setForm({ ...form, appliedDate: e.target.value })} />
        <input placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button>Add Application</button>
      </form>

      <div className="filters">
        {['All', 'Applied', 'Interview', 'Offer', 'Rejected'].map(s => (
          <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>

      <section className="grid">
        {visible.map(item => (
          <article className="card" key={item.id}>
            <div className="row"><h2>{item.company}</h2><span className="badge">{item.status}</span></div>
            <p>{item.role}</p>
            <small>{item.appliedDate || 'Date not set'} {item.notes ? `• ${item.notes}` : ''}</small>
            <button className="danger" onClick={() => remove(item.id)}>Delete</button>
          </article>
        ))}
      </section>
    </main>
  );
}
