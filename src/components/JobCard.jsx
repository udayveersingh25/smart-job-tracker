import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiBookmark, FiMapPin, FiDollarSign } from 'react-icons/fi';
import { FaBookmark } from 'react-icons/fa';
import { formatCurrency, formatDate, getStatusBadgeClass } from '../utils/helpers';
import { getCompanyLogo } from '../services/api';
import { useApplications } from '../hooks/useApplications';
import { toast } from 'react-toastify';

const JobCard = ({ app }) => {
  const navigate = useNavigate();
  const { deleteApplication, toggleBookmark } = useApplications();

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete the application for ${app.company}?`)) {
      deleteApplication(app.id);
      toast.success('Application deleted');
    }
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    toggleBookmark(app.id);
    toast.info(app.bookmarked ? 'Job unbookmarked' : 'Job bookmarked');
  };

  return (
    <div 
      className="glass-panel"
      style={{
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        position: 'relative',
        height: '100%',
      }}
      onClick={() => navigate(`/applications/${app.id}`)}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        e.currentTarget.style.borderColor = 'var(--border-hover)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.borderColor = 'var(--border-color)';
      }}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <img 
              src={getCompanyLogo(app.company)} 
              alt={`${app.company} logo`} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.target.onerror = null;
                // fallback inner HTML could be text or initials, but we'll use a placeholder image from clearbit GitHub.
                e.target.src = 'https://logo.clearbit.com/github.com';
              }}
            />
          </div>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.25rem' }}>
              {app.role}
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>{app.company}</p>
          </div>
        </div>

        <button 
          className="btn-icon" 
          onClick={handleBookmark}
          style={{ color: app.bookmarked ? 'var(--warning)' : 'var(--text-muted)' }}
        >
          {app.bookmarked ? <FaBookmark size={20} /> : <FiBookmark size={20} />}
        </button>
      </div>

      <div style={{ marginTop: '0.5rem' }}>
        <span className={`badge ${getStatusBadgeClass(app.status)}`}>
          {app.status}
        </span>
      </div>

      <div className="flex flex-col gap-2 mt-2 text-secondary" style={{ fontSize: '0.875rem' }}>
        <div className="flex items-center gap-2">
          <FiMapPin size={16} />
          {app.location} • {app.platform}
        </div>
        <div className="flex items-center gap-2 text-success">
          <FiDollarSign size={16} />
          {formatCurrency(app.salary)}
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <div className="flex justify-between items-center text-muted" style={{ fontSize: '0.75rem' }}>
          <span>Applied: {formatDate(app.appliedDate)}</span>
          <div className="flex gap-2">
            <button 
              className="btn-icon" 
              onClick={(e) => { e.stopPropagation(); navigate(`/applications/${app.id}`); }}
              title="Edit"
            >
              <FiEdit2 size={16} />
            </button>
            <button 
              className="btn-icon text-danger" 
              onClick={handleDelete}
              title="Delete"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
