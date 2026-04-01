import React, { useState, useMemo } from 'react';
import { useApplications } from '../hooks/useApplications';
import { useDebounce } from '../hooks/useDebounce';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { FiInbox } from 'react-icons/fi';

const TABS = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected', 'Bookmarked'];

const Applications = () => {
  const { applications } = useApplications();
  const [activeTab, setActiveTab] = useState('All');
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  const [filters, setFilters] = useState({ status: '', platform: '' });
  const [sortOption, setSortOption] = useState('AppliedDateDesc');

  const filteredAndSortedApps = useMemo(() => {
    let result = applications;

    // 1. Tab Filtering
    if (activeTab === 'Bookmarked') {
      result = result.filter(app => app.bookmarked);
    } else if (activeTab !== 'All') {
      result = result.filter(app => app.status === activeTab);
    }

    // 2. Search filtering
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(app => 
        app.company.toLowerCase().includes(lowerSearch) || 
        app.role.toLowerCase().includes(lowerSearch)
      );
    }

    // 3. Dropdown Filters
    if (filters.status) result = result.filter(app => app.status === filters.status);
    if (filters.platform) result = result.filter(app => app.platform === filters.platform);

    // 4. Sorting
    result.sort((a, b) => {
      switch (sortOption) {
        case 'AppliedDateDesc':
          return new Date(b.appliedDate) - new Date(a.appliedDate);
        case 'AppliedDateAsc':
          return new Date(a.appliedDate) - new Date(b.appliedDate);
        case 'SalaryDesc':
          return (b.salary || 0) - (a.salary || 0);
        case 'SalaryAsc':
          return (a.salary || 0) - (b.salary || 0);
        case 'CompanyName':
          return a.company.localeCompare(b.company);
        default:
          return 0;
      }
    });

    return result;
  }, [applications, activeTab, debouncedSearch, filters, sortOption]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Applications Pipeline</h1>
          <p className="page-subtitle">Manage and track all your active job applications.</p>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', overflowX: 'auto' }}>
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setFilters({ status: '', platform: '' }); }}
              style={{
                padding: '0.75rem 1rem',
                color: activeTab === tab ? 'var(--accent-primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === tab ? '2px solid var(--accent-primary)' : '2px solid transparent',
                fontWeight: activeTab === tab ? '600' : '400',
                transition: 'var(--transition)',
                whiteSpace: 'nowrap'
              }}
            >
              {tab} {activeTab === tab && <span style={{ 
                background: 'rgba(99, 102, 241, 0.1)', 
                padding: '0.125rem 0.5rem', 
                borderRadius: '1rem', 
                fontSize: '0.75rem',
                marginLeft: '0.5rem'
              }}>{filteredAndSortedApps.length}</span>}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <Filters 
            filters={filters} 
            setFilters={setFilters} 
            sortOption={sortOption} 
            setSortOption={setSortOption} 
          />
        </div>
      </div>

      {filteredAndSortedApps.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center text-muted" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <FiInbox size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <h3>No applications found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredAndSortedApps.map(app => (
            <JobCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications;
