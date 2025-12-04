
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    // login simulado: admin emails => admin role, others => user
    login(email, password);
    navigate(from, { replace: true });
  };

  return (
    <div className="container my-4" style={{maxWidth:520}}>
      <h3>Iniciar sesión</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
        <input className="form-control mb-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required />
        <button className="btn btn-primary">Entrar</button>
      </form>
      <p className="mt-3">Usa <strong>admin@admin.com</strong> o <strong>admin@example.com</strong> para admin.</p>
    </div>
  );
}
