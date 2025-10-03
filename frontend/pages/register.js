import { useState } from 'react';
import API from '../lib/api';
import Router from 'next/router';
export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [err, setErr] = useState('');

  async function handleSubmit(e){
    e.preventDefault();
    if(form.password.length < 8){ setErr('Password must be at least 8 characters'); return; }
    try {
      const res = await API.post('/auth/register', form);
      // store token cookie
      document.cookie = `token=${res.data.token}; path=/`;
      Router.push('/dashboard');
    } catch (e) { setErr(e.response?.data?.message || 'Register error'); }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl mb-4">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full p-2 border rounded" />
        <input required type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full p-2 border rounded" />
        <input required type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" className="w-full p-2 border rounded" />
        {err && <div className="text-red-500">{err}</div>}
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
      </form>
    </div>
  );
}
