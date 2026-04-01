import React from 'react';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444'];

export const StagePieChart = ({ data }) => {
  return (
    <div className="glass-panel" style={{ height: '350px', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ marginBottom: '1rem', textAlign: 'center', fontSize: '1.125rem', fontWeight: '600' }}>Applications by Stage</h3>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
            itemStyle={{ color: 'var(--text-primary)' }}
          />
            <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ paddingTop: '10px' }}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const ActivityBarChart = ({ data }) => {
  return (
    <div className="glass-panel" style={{ height: '350px', padding: '1rem' }}>
      <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Monthly Application Activity</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis dataKey="month" stroke="var(--text-secondary)" />
          <YAxis stroke="var(--text-secondary)" />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }} 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
          />
          <Bar dataKey="applications" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
