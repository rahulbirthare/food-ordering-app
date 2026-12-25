import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, useApp } from './context';
import Header from './components/Header';
import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import Menu from './pages/Menu';
import Checkout from './pages/Checkout';
import './styles.css';

function Protected() {
  return useApp().user ? <Outlet /> : <Navigate to="/login" replace />;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppProvider>
      <Header />
      <Routes>
        <Route path="/register" element={<AuthPage key="register" isRegister />} />
        <Route path="/login" element={<AuthPage key="login" />} />
        <Route element={<Protected />}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/order-summary" element={<Menu showSummary />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  </BrowserRouter>
);
