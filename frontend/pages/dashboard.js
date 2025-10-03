import { useEffect, useState } from 'react';
import ProtectedRoute from '../components/ProtectedRoute';
import API from '../lib/api';
import Cookies from 'js-cookie';
import Router from 'next/router';

export default function Dashboard(){
  const [profile, setProfile] = useState(null);
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title:'', content:'' });
  const [q, setQ] = useState('');

  useEffect(()=>{ fetchProfile(); fetchNotes(); }, []);

  async function fetchProfile(){
    try {
      const r = await API.get('/auth/me');
      setProfile(r.data);
    } catch (e) { console.error(e); }
  }

  async function fetchNotes(){
    try {
      const r = await API.get('/notes', { params: { q } });
      setNotes(r.data);
    } catch (e) { console.error(e); }
  }

  async function createNote(e){
    e.preventDefault();
    if (!form.title) return;
    const r = await API.post('/notes', form);
    setNotes(prev => [r.data, ...prev]);
    setForm({ title:'', content:'' });
  }

  async function logout(){
    Cookies.remove('token');
    Router.push('/login');
  }

  return (
    <ProtectedRoute>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl">Welcome, {profile?.name}</h2>
            <div className="text-sm text-gray-600">{profile?.email}</div>
          </div>
          <div>
            <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
          </div>
        </div>

        <div className="mb-4">
          <form onSubmit={createNote} className="space-y-2">
            <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="w-full p-2 border rounded" />
            <textarea value={form.content} onChange={e=>setForm({...form, content:e.target.value})} placeholder="Content" className="w-full p-2 border rounded" />
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Note</button>
          </form>
        </div>

        <div className="mb-4">
          <input placeholder="Search notes..." value={q} onChange={e=>setQ(e.target.value)} className="p-2 border rounded w-full" />
          <button onClick={fetchNotes} className="mt-2 px-3 py-1 border rounded">Search</button>
        </div>

        <div className="space-y-3">
          {notes.map(n => (
            <div key={n._id} className="p-3 border rounded">
              <div className="flex justify-between">
                <h4 className="font-semibold">{n.title}</h4>
                <div>
                  <button onClick={async()=>{await API.delete('/notes/'+n._id); setNotes(notes.filter(x=>x._id!==n._id));}} className="text-sm mr-2">Delete</button>
                </div>
              </div>
              <p className="text-sm text-gray-700">{n.content}</p>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
