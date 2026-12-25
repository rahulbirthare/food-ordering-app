import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../context';
import { post } from '../api';

const FIELDS = [
  ['name', 'Full Name', 'text', 'Enter your name'],
  ['email', 'Email Address', 'email', 'Enter your email'],
  ['password', 'Password', 'password', 'Enter your password'],
];

export default function AuthPage({ isRegister }) {
  const { user, login } = useApp();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const title = isRegister ? 'Register' : 'Login';

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    if (isRegister && !values.name.trim()) return setError('Full name is required.');
    if (!/^\S+@\S+\.\S+$/.test(values.email)) return setError('Enter a valid email.');
    if (values.password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    try {
      const data = await post(isRegister ? '/api/register' : '/api/login', values);
      if (isRegister) navigate('/login');
      else login(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth">
      <form onSubmit={submit} noValidate>
        <h1>{title}</h1>
        {FIELDS.slice(isRegister ? 0 : 1).map(([key, label, type, hint]) => (
          <label key={key}>{label}
            <input type={type} placeholder={hint} value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
          </label>
        ))}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn">{title}</button>
        <p>{isRegister
          ? <>Already registered? <Link to="/login">Login</Link></>
          : <Link to="/register">If not registered, please Register!</Link>}</p>
      </form>
    </main>
  );
}
