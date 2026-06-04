import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username || !email || !password) { setError('All fields are required.'); return; }
    if (register(username, email, password)) {
      navigate('/');
    } else {
      setError('An account with this email already exists.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16">
      <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-4">
        <div>
          <label className="block font-bold mb-1">Username</label>
          <input className="vintage-input" value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <div>
          <label className="block font-bold mb-1">Email</label>
          <input className="vintage-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block font-bold mb-1">Password</label>
          <input className="vintage-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="vintage-btn w-full text-center">Register</button>
        <p className="text-center text-sm">Already have an account? <Link to="/login" style={{ color: '#d4af37', fontWeight: 'bold' }}>Login</Link></p>
      </form>
    </div>
  );
}
