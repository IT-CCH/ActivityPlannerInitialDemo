import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const EngagementChart = ({ data, type = 'line', title, timeframe = 'week' }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 clinical-shadow-md">
          <p className="text-sm font-medium text-foreground mb-1">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-sm text-muted-foreground">{entry?.name}:</span>
              <span className="text-sm font-medium text-foreground">{entry?.value}%</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    if (type === 'bar') {
      return (
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
            axisLine={{ stroke: 'var(--color-border)' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
            axisLine={{ stroke: 'var(--color-border)' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="engagement" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
        </BarChart>
      );
    }

    return (
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis 
          dataKey="name" 
          tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
          axisLine={{ stroke: 'var(--color-border)' }}
        />
        <YAxis 
          tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
          axisLine={{ stroke: 'var(--color-border)' }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="engagement" 
          stroke="var(--color-primary)" 
          strokeWidth={3}
          dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
        />
        {data?.[0]?.attendance && (
          <Line 
            type="monotone" 
            dataKey="attendance" 
            stroke="var(--color-accent)" 
            strokeWidth={2}
            dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 3 }}
          />
        )}
      </LineChart>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="TrendingUp" size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">
                {timeframe === 'week' ? 'Last 7 days' : 
                 timeframe === 'month'? 'Last 30 days' : 'This year'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Engagement</span>
              </div>
              {data?.[0]?.attendance && (
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-accent"></div>
                  <span className="text-muted-foreground">Attendance</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
        
        {/* Summary stats */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-foreground">
                {Math.round(data?.reduce((acc, item) => acc + item?.engagement, 0) / data?.length)}%
              </p>
              <p className="text-sm text-muted-foreground">Avg Engagement</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-foreground">
                {Math.max(...data?.map(item => item?.engagement))}%
              </p>
              <p className="text-sm text-muted-foreground">Peak Day</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-foreground">
                {data?.filter(item => item?.engagement > 75)?.length}
              </p>
              <p className="text-sm text-muted-foreground">High Days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngagementChart;