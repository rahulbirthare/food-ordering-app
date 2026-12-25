import { createContext, useContext, useState } from 'react';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); }
    catch { localStorage.removeItem('user'); return null; }
  });
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState({});

  const login = (u) => { localStorage.setItem('user', JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.removeItem('user'); setUser(null); setCart({}); };
  const change = (name, step) =>
    setCart((c) => {
      const next = { ...c, [name]: (c[name] || 0) + step };
      if (next[name] < 1) delete next[name];
      return next;
    });

  const lines = Object.entries(cart).map(([name, qty]) => ({
    name, qty, price: Number(items.find((i) => i.name === name)?.price || 0),
  }));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);

  return (
    <AppContext.Provider value={{ user, login, logout, items, setItems, cart, setCart, change, lines, count, total }}>
      {children}
    </AppContext.Provider>
  );
}
