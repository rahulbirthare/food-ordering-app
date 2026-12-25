import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context';

export default function Header() {
  const { user, logout, count } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <header className="header">
      <Link to="/" className="brand"><img src="/restaurant_24px.svg" alt="" />Food's Restaurant</Link>
      {!user && <nav><Link to="/register">sign up</Link><Link to="/login">Login</Link></nav>}
      <div className="right">
        {user && pathname === '/menu' && count > 0 && (
          <button className="cart" aria-label="Open cart" onClick={() => navigate('/order-summary')}>
            🛒<span>{count}</span>
          </button>
        )}
        {user && <button className="link" onClick={logout}>Logout</button>}
      </div>
    </header>
  );
}
