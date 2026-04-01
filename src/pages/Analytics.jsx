import React from 'react';
import { useApplications } from '../hooks/useApplications';
import { StagePieChart, ActivityBarChart } from '../components/Charts';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, subMonths, isAfter } from 'date-fns';

const Analytics = () => {
  const { applications, loading } = useApplications();

  if (loading) return <div>Loading Analytics...</div>;

  // Pie Chart Data
  const pieData = [
    { name: 'Applied', value: applications.filter(a => a.status === 'Applied').length },
    { name: 'Interviewing', value: applications.filter(a => a.status === 'Interviewing').length },
    { name: 'Offer', value: applications.filter(a => a.status === 'Offer').length },
    { name: 'Rejected', value: applications.filter(a => a.status === 'Rejected').length }
  ].filter(d => d.value > 0);


  // Applications Over Time Data for Area Chart
  const sixMonthsAgo = subMonths(new Date(), 6);
  const recentApps = applications.filter(app => {
    if(!app.appliedDate) return false;
    return isAfter(parseISO(app.appliedDate), sixMonthsAgo);
  });

  const monthDataMap = {};
  for(let i = 5; i >= 0; i--) {
     const monthStr = format(subMonths(new Date(), i), 'MMM');
     monthDataMap[monthStr] = { month: monthStr, apps: 0, interviews: 0, offers: 0 };
  }

  recentApps.forEach(app => {
    const month = format(parseISO(app.appliedDate), 'MMM');
    if (monthDataMap[month]) {
      monthDataMap[month].apps += 1;
      if (app.status === 'Interviewing' || app.status === 'Offer' || app.interviewDate) {
        monthDataMap[month].interviews += 1;
      }
      if (app.status === 'Offer') {
        monthDataMap[month].offers += 1;
      }
    }
  });

  const timelineData = Object.values(monthDataMap);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Detailed insights into your job search pipeline.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        <StagePieChart data={pieData} />
        
        <ActivityBarChart data={timelineData.map(({month, apps}) => ({ month, applications: apps }))} />

        <div className="glass-panel" style={{ height: '400px', padding: '1.5rem', gridColumn: '1 / -1' }}>
          <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Application Funnel Tracking (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--info)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--info)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorInterviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--warning)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--warning)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--success)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--success)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              />
              <Area type="monotone" dataKey="apps" stroke="var(--info)" fillOpacity={1} fill="url(#colorApps)" name="Applications Sent" />
              <Area type="monotone" dataKey="interviews" stroke="var(--warning)" fillOpacity={1} fill="url(#colorInterviews)" name="Interviews Scheduled" />
              <Area type="monotone" dataKey="offers" stroke="var(--success)" fillOpacity={1} fill="url(#colorOffers)" name="Offers Received" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default Analytics;
