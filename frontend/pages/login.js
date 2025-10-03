import { useState } from 'react';
import API from '../lib/api';
import Router from 'next/router';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const [err, setErr] = useState('');

  async function submit(e){
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      document.cookie = `token=${res.data.token}; path=/`;
      Router.push('/dashboard');
    } catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl mb-4">Login</h1>
      <form onSubmit={submit} className="space-y-3">
        <input required type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full p-2 border rounded" />
        <input required type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" className="w-full p-2 border rounded" />
        {err && <div className="text-red-500">{err}</div>}
        <button className="px-4 py-2 bg-green-600 text-white rounded">Login</button>
      </form>
    </div>
  );
}
