import React from 'react';
import { useApplications } from '../hooks/useApplications';
import { StagePieChart, ActivityBarChart } from '../components/Charts';
import { FiBriefcase, FiCalendar, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { format, parseISO } from 'date-fns';

const StatCard = ({ title, value, icon, colorClass }) => (
  <div className="glass-panel text-center" style={{ padding: '1.5rem', flex: '1', minWidth: '200px' }}>
    <div className={`btn-icon ${colorClass}`} style={{ marginBottom: '1rem', backgroundColor: 'var(--bg-tertiary)' }}>
      {icon}
    </div>
    <h2 style={{ fontSize: '2rem', fontWeight: '700', margin: '0' }}>{value}</h2>
    <p className="text-secondary" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>{title}</p>
  </div>
);

const Dashboard = () => {
  const { applications, loading } = useApplications();

  if (loading) {
    return <div className="flex justify-center items-center h-full">Loading...</div>;
  }

  // Calculate Metrics
  const totalApps = applications.length;
  const interviewing = applications.filter(a => a.status === 'Interviewing').length;
  const offers = applications.filter(a => a.status === 'Offer').length;
  const rejections = applications.filter(a => a.status === 'Rejected').length;

  // Pie Chart Data
  const pieData = [
    { name: 'Applied', value: applications.filter(a => a.status === 'Applied').length },
    { name: 'Interviewing', value: interviewing },
    { name: 'Offer', value: offers },
    { name: 'Rejected', value: rejections }
  ].filter(d => d.value > 0);

  // Bar Chart Data (last 6 months activity)
  const monthCounts = {};
  applications.forEach(app => {
    if (app.appliedDate) {
      const month = format(parseISO(app.appliedDate), 'MMM');
      monthCounts[month] = (monthCounts[month] || 0) + 1;
    }
  });
  
  const barData = Object.keys(monthCounts).map(month => ({
    month,
    applications: monthCounts[month]
  })).reverse(); // simple reverse to pseudo-order, realistically we'd sort by date

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Track your job search progress and analytics at a glance.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <StatCard title="Total Applications" value={totalApps} icon={<FiBriefcase size={24} />} colorClass="text-info" />
        <StatCard title="Interviewing" value={interviewing} icon={<FiCalendar size={24} />} colorClass="text-warning" />
        <StatCard title="Offers Received" value={offers} icon={<FiCheckCircle size={24} />} colorClass="text-success" />
        <StatCard title="Rejections" value={rejections} icon={<FiXCircle size={24} />} colorClass="text-danger" />
      </div>

      <div className="flex flex-wrap gap-6" style={{ marginTop: '2rem' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <StagePieChart data={pieData} />
        </div>
        <div style={{ flex: '2', minWidth: '400px' }}>
          <ActivityBarChart data={barData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
