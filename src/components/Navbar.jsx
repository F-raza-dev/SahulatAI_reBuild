import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, PlusCircle, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container flex items-center justify-between" style={{ height: 'var(--header-height)' }}>
        <Link to="/" className="brand flex items-center gap-2">
          <div className="logo-icon">
            <MapPin size={24} color="white" />
          </div>
          <span className="brand-name">SahaulatAI</span>
        </Link>

        <div className="nav-links flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/" className={`nav-item ${isActive('/')}`}>
                <PlusCircle size={20} />
                <span>Report</span>
              </Link>
              <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </Link>

              <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.1)', margin: '0 8px' }}></div>

              <div className="flex items-center gap-2" style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginRight: '8px' }}>
                <User size={16} />
                <span>{user.name}</span>
              </div>

              <button onClick={logout} className="nav-item" style={{ background: 'none', border: 'none', cursor: 'pointer' }} title="Logout">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Sign In
            </Link>
          )}
        </div>
      </div>

      <style>{`
        .navbar {
          background-color: rgba(20, 20, 30, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .brand-name {
          font-size: 1.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, white 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .logo-icon {
          background: linear-gradient(135deg, hsl(var(--primary-color)), hsl(var(--secondary-color)));
          padding: 8px;
          border-radius: 12px;
          display: flex;
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: hsl(var(--text-secondary));
          padding: 8px 16px;
          border-radius: var(--radius-md);
          font-weight: 500;
          transition: all 0.2s;
        }
        .nav-item:hover {
          color: white;
          background-color: rgba(255,255,255,0.05);
        }
        .nav-item.active {
          color: white;
          background-color: hsl(var(--bg-input));
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
