import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ParticipationChart = ({ data, timeRange }) => {
  const formatTooltip = (value, name) => {
    if (name === 'attendance') return [`${value}%`, 'Attendance Rate'];
    if (name === 'engagement') return [`${value}%`, 'Engagement Score'];
    return [value, name];
  };

  const formatXAxisLabel = (tickItem) => {
    if (timeRange === 'daily') return tickItem;
    if (timeRange === 'weekly') return `Week ${tickItem}`;
    if (timeRange === 'monthly') return tickItem;
    return tickItem;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 clinical-shadow">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Participation Trends</h3>
        <p className="text-sm text-muted-foreground">
          Track attendance rates and engagement scores over time
        </p>
      </div>
      
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="period" 
              tickFormatter={formatXAxisLabel}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              domain={[0, 100]}
            />
            <Tooltip 
              formatter={formatTooltip}
              contentStyle={{
                backgroundColor: 'var(--color-popover)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-md)'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="attendance" 
              stroke="var(--color-primary)" 
              strokeWidth={2}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="engagement" 
              stroke="var(--color-accent)" 
              strokeWidth={2}
              dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-accent)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ParticipationChart;