import React from 'react';

const Filters = ({ filters, setFilters, sortOption, setSortOption }) => {
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
      
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Status:</label>
        <select 
          name="status" 
          value={filters.status} 
          onChange={handleFilterChange}
          className="input-base"
          style={{ padding: '0.5rem', width: 'auto' }}
        >
          <option value="">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Platform:</label>
        <select 
          name="platform" 
          value={filters.platform} 
          onChange={handleFilterChange}
          className="input-base"
          style={{ padding: '0.5rem', width: 'auto' }}
        >
          <option value="">All Platforms</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Indeed">Indeed</option>
          <option value="Referral">Referral</option>
          <option value="Company Website">Company Website</option>
          <option value="Otta">Otta</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Sort By:</label>
        <select 
          value={sortOption} 
          onChange={(e) => setSortOption(e.target.value)}
          className="input-base"
          style={{ padding: '0.5rem', width: 'auto' }}
        >
          <option value="AppliedDateDesc">Newest First</option>
          <option value="AppliedDateAsc">Oldest First</option>
          <option value="SalaryDesc">Salary (High to Low)</option>
          <option value="SalaryAsc">Salary (Low to High)</option>
          <option value="CompanyName">Company Name</option>
        </select>
      </div>
      
    </div>
  );
};

export default Filters;
