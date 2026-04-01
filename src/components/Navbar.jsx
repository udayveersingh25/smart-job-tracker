import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiBriefcase, 
  FiBarChart2, 
  FiPlusCircle 
} from 'react-icons/fi';

const Navbar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiHome size={20} /> },
    { name: 'Applications', path: '/applications', icon: <FiBriefcase size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <FiBarChart2 size={20} /> },
  ];

  return (
    <nav style={{
      width: '260px',
      backgroundColor: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-color)',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      height: '100vh'
    }}>
      <div style={{ marginBottom: '3.5rem', padding: '0 0.5rem' }}>
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '0.875rem'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
            padding: '0.5rem 0.625rem',
            borderRadius: 'var(--radius-lg)',
            color: 'white',
            fontWeight: '800',
            fontSize: '1.25rem',
            letterSpacing: '0.05em',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            JT
          </div>
          <h1 style={{ 
            fontSize: '1.5rem', 
            fontWeight: '800',
            letterSpacing: '-0.03em',
            background: 'linear-gradient(to right, #ffffff, #a5b4fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0
          }}>
            Job Tracker
          </h1>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              backgroundColor: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
              fontWeight: isActive ? '600' : '400',
              textDecoration: 'none',
              transition: 'var(--transition)'
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>

      <div style={{ marginTop: 'auto' }}>
        <NavLink to="/applications/new" style={{ textDecoration: 'none' }}>
          <button className="btn-primary w-full" style={{ justifyContent: 'center' }}>
            <FiPlusCircle size={18} />
            <span>Add Job</span>
          </button>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
