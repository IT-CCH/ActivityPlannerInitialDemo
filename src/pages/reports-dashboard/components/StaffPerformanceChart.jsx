import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StaffPerformanceChart = ({ data }) => {
  const formatTooltip = (value, name) => {
    if (name === 'activitiesLed') return [`${value} activities`, 'Activities Led'];
    if (name === 'avgEngagement') return [`${value}%`, 'Avg Engagement'];
    return [value, name];
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 clinical-shadow">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Staff Performance</h3>
        <p className="text-sm text-muted-foreground">
          Activities led and average engagement scores by staff member
        </p>
      </div>
      
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="name" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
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
            <Bar 
              dataKey="activitiesLed" 
              fill="var(--color-secondary)" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StaffPerformanceChart;