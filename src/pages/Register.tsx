import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/auth/register', { email, password, name });
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      alert('Registration failed. Try a different email.');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg bg-slate-800 p-8 shadow-md border border-slate-700">
        <h2 className="mb-6 text-2xl font-bold text-white text-center">Create Account</h2>
        <div className="mb-4">
          <label className="block text-sm text-slate-400">Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full rounded bg-slate-700 p-2 text-white outline-none border border-slate-600 focus:border-indigo-500" required />
        </div>
        <div className="mb-4">
          <label className="block text-sm text-slate-400">Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full rounded bg-slate-700 p-2 text-white outline-none border border-slate-600 focus:border-indigo-500" required />
        </div>
        <div className="mb-6">
          <label className="block text-sm text-slate-400">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded bg-slate-700 p-2 text-white outline-none border border-slate-600 focus:border-indigo-500" required />
        </div>
        <button type="submit" className="w-full rounded bg-indigo-600 p-2 font-semibold text-white hover:bg-indigo-500 transition-colors">Register</button>
        <p className="mt-4 text-xs text-center text-slate-400">Already have an account? <Link to="/login" className="text-indigo-400 hover:underline">Login here</Link></p>
      </form>
    </div>
  );
}
