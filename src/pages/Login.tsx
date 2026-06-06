import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/auth/login', { email, password });
      login(res.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      alert('Invalid login credentials.');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg bg-slate-800 p-8 shadow-md border border-slate-700">
        <h2 className="mb-6 text-2xl font-bold text-white text-center">Sign In</h2>
        <div className="mb-4">
          <label className="block text-sm text-slate-400">Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full rounded bg-slate-700 p-2 text-white outline-none border border-slate-600 focus:border-indigo-500" required />
        </div>
        <div className="mb-6">
          <label className="block text-sm text-slate-400">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded bg-slate-700 p-2 text-white outline-none border border-slate-600 focus:border-indigo-500" required />
        </div>
        <button type="submit" className="w-full rounded bg-indigo-600 p-2 font-semibold text-white hover:bg-indigo-500 transition-colors">Login</button>
        <p className="mt-4 text-xs text-center text-slate-400">Don't have an account? <Link to="/register" className="text-indigo-400 hover:underline">Register here</Link></p>
      </form>
    </div>
  );
}
