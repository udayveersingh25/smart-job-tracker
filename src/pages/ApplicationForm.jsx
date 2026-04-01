import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { useApplications } from '../hooks/useApplications';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

const schema = yup.object().shape({
  company: yup.string().required('Company name is required'),
  role: yup.string().required('Role is required'),
  location: yup.string(),
  salary: yup.number().transform((value) => (isNaN(value) ? undefined : value)).nullable(),
  platform: yup.string(),
  status: yup.string().required('Status is required'),
  appliedDate: yup.date().required('Applied date is required'),
  interviewDate: yup.date().nullable(),
  notes: yup.string(),
});

const ApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();
  const isEditing = Boolean(id);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      status: 'Applied',
      platform: 'LinkedIn',
      appliedDate: new Date().toISOString().split('T')[0],
      location: 'Remote'
    }
  });

  useEffect(() => {
    if (isEditing) {
      const existingApp = applications.find(app => app.id === id);
      if (existingApp) {
        Object.keys(existingApp).forEach(key => {
          let value = existingApp[key];
          // format dates for input[type="date"]
          if ((key === 'appliedDate' || key === 'interviewDate') && value) {
            value = new Date(value).toISOString().split('T')[0];
          }
          setValue(key, value);
        });
      } else {
        toast.error('Application not found');
        navigate('/applications');
      }
    }
  }, [id, isEditing, applications, setValue, navigate]);

  const onSubmit = (data) => {
    try {
      if (isEditing) {
        updateApplication({ ...data, id, bookmarked: applications.find(a => a.id === id)?.bookmarked || false });
        toast.success('Application updated successfully');
      } else {
        addApplication({ ...data, id: uuidv4(), bookmarked: false });
        toast.success('Application added successfully');
      }
      navigate('/applications');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="page-header" style={{ alignItems: 'center' }}>
        <div>
          <button 
            onClick={() => navigate('/applications')} 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}
          >
            <FiArrowLeft /> Back to Applications
          </button>
          <h1 className="page-title">{isEditing ? 'Edit Application' : 'Add Application'}</h1>
          <p className="page-subtitle">Track your progress and stay organized.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {/* Company */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Company Name *</label>
              <input 
                type="text" 
                className="input-base" 
                placeholder="Google" 
                {...register('company')} 
                style={{ borderColor: errors.company ? 'var(--danger)' : 'var(--border-color)' }}
              />
              {errors.company && <span className="text-danger" style={{ fontSize: '0.75rem' }}>{errors.company.message}</span>}
            </div>

            {/* Role */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Role *</label>
              <input 
                type="text" 
                className="input-base" 
                placeholder="Frontend Developer" 
                {...register('role')} 
                style={{ borderColor: errors.role ? 'var(--danger)' : 'var(--border-color)' }}
              />
              {errors.role && <span className="text-danger" style={{ fontSize: '0.75rem' }}>{errors.role.message}</span>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {/* Location */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Location</label>
              <input 
                type="text" 
                className="input-base" 
                placeholder="Remote, NY, etc." 
                {...register('location')} 
              />
            </div>

            {/* Salary */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Salary</label>
              <input 
                type="number" 
                className="input-base" 
                placeholder="120000" 
                {...register('salary')} 
                style={{ borderColor: errors.salary ? 'var(--danger)' : 'var(--border-color)' }}
              />
              {errors.salary && <span className="text-danger" style={{ fontSize: '0.75rem' }}>{errors.salary.message}</span>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {/* Platform */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Platform</label>
              <select className="input-base" {...register('platform')}>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Indeed">Indeed</option>
                <option value="Referral">Referral</option>
                <option value="Company Website">Company Website</option>
                <option value="Otta">Otta</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Status *</label>
              <select className="input-base" {...register('status')}>
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {/* Applied Date */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Applied Date *</label>
              <input 
                type="date" 
                className="input-base" 
                {...register('appliedDate')} 
                style={{ borderColor: errors.appliedDate ? 'var(--danger)' : 'var(--border-color)' }}
              />
              {errors.appliedDate && <span className="text-danger" style={{ fontSize: '0.75rem' }}>{errors.appliedDate.message}</span>}
            </div>

            {/* Interview Date */}
            <div className="flex flex-col gap-2">
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Interview Date</label>
              <input 
                type="date" 
                className="input-base" 
                {...register('interviewDate')} 
              />
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Notes</label>
            <textarea 
              className="input-base" 
              placeholder="Any additional details or links..." 
              rows="4"
              {...register('notes')} 
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={() => navigate('/applications')}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <FiSave size={16} />
              {isEditing ? 'Save Changes' : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
