import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const EngagementHistory = ({ activityId }) => {
  const [timeRange, setTimeRange] = useState('30');
  const [viewType, setViewType] = useState('trends');

  const timeRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 3 months' },
    { value: '365', label: 'Last year' }
  ];

  const viewTypeOptions = [
    { value: 'trends', label: 'Engagement Trends' },
    { value: 'distribution', label: 'Engagement Distribution' },
    { value: 'participants', label: 'Participant Analysis' }
  ];

  // Mock historical data
  const engagementTrends = [
    { date: '2025-01-01', high: 8, medium: 4, low: 2, total: 14 },
    { date: '2025-01-02', high: 10, medium: 3, low: 1, total: 14 },
    { date: '2025-01-03', high: 7, medium: 5, low: 2, total: 14 },
    { date: '2025-01-04', high: 9, medium: 4, low: 1, total: 14 },
    { date: '2025-01-05', high: 11, medium: 2, low: 1, total: 14 },
    { date: '2025-01-06', high: 8, medium: 4, low: 2, total: 14 },
    { date: '2025-01-07', high: 12, medium: 2, low: 0, total: 14 }
  ];

  const engagementDistribution = [
    { name: 'High Engagement', value: 65, color: 'var(--color-success)' },
    { name: 'Medium Engagement', value: 25, color: 'var(--color-warning)' },
    { name: 'Low Engagement', value: 10, color: 'var(--color-error)' }
  ];

  const participantAnalysis = [
    {
      id: 1,
      name: "Margaret Thompson",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      totalSessions: 12,
      averageEngagement: 'high',
      trend: 'improving',
      lastEngagement: 'high',
      consistencyScore: 92
    },
    {
      id: 2,
      name: "Robert Johnson",
      avatar: "https://randomuser.me/api/portraits/men/72.jpg",
      totalSessions: 10,
      averageEngagement: 'medium',
      trend: 'stable',
      lastEngagement: 'medium',
      consistencyScore: 78
    },
    {
      id: 3,
      name: "Dorothy Williams",
      avatar: "https://randomuser.me/api/portraits/women/75.jpg",
      totalSessions: 8,
      averageEngagement: 'high',
      trend: 'improving',
      lastEngagement: 'high',
      consistencyScore: 85
    },
    {
      id: 4,
      name: "James Brown",
      avatar: "https://randomuser.me/api/portraits/men/65.jpg",
      totalSessions: 6,
      averageEngagement: 'low',
      trend: 'declining',
      lastEngagement: 'low',
      consistencyScore: 45
    }
  ];

  const getEngagementColor = (level) => {
    switch (level) {
      case 'high': return 'text-success bg-success/10 border-success/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return { name: 'TrendingUp', color: 'var(--color-success)' };
      case 'declining': return { name: 'TrendingDown', color: 'var(--color-error)' };
      default: return { name: 'Minus', color: 'var(--color-warning)' };
    }
  };

  const renderTrendsView = () => (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-foreground mb-4">Engagement Trends Over Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={engagementTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="high" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                name="High Engagement"
              />
              <Line 
                type="monotone" 
                dataKey="medium" 
                stroke="var(--color-warning)" 
                strokeWidth={2}
                name="Medium Engagement"
              />
              <Line 
                type="monotone" 
                dataKey="low" 
                stroke="var(--color-error)" 
                strokeWidth={2}
                name="Low Engagement"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={20} color="var(--color-success)" />
            <span className="text-sm font-medium text-muted-foreground">Average High Engagement</span>
          </div>
          <p className="text-2xl font-semibold text-success">9.3</p>
          <p className="text-xs text-muted-foreground mt-1">participants per session</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Activity" size={20} color="var(--color-warning)" />
            <span className="text-sm font-medium text-muted-foreground">Engagement Rate</span>
          </div>
          <p className="text-2xl font-semibold text-warning">78%</p>
          <p className="text-xs text-muted-foreground mt-1">high + medium engagement</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={20} color="var(--color-primary)" />
            <span className="text-sm font-medium text-muted-foreground">Consistency Score</span>
          </div>
          <p className="text-2xl font-semibold text-primary">85%</p>
          <p className="text-xs text-muted-foreground mt-1">regular participation</p>
        </div>
      </div>
    </div>
  );

  const renderDistributionView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Engagement Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={engagementDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {engagementDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            {engagementDistribution?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                />
                <span className="text-sm text-muted-foreground">{item?.name}</span>
                <span className="text-sm font-medium text-foreground">{item?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Weekly Comparison</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="date" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { weekday: 'short' })}
                />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="high" stackId="a" fill="var(--color-success)" name="High" />
                <Bar dataKey="medium" stackId="a" fill="var(--color-warning)" name="Medium" />
                <Bar dataKey="low" stackId="a" fill="var(--color-error)" name="Low" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderParticipantsView = () => (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-foreground mb-4">Individual Participant Analysis</h3>
        <div className="space-y-4">
          {participantAnalysis?.map((participant) => {
            const trendIcon = getTrendIcon(participant?.trend);
            
            return (
              <div key={participant?.id} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="User" size={24} color="var(--color-primary)" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-foreground">{participant?.name}</h4>
                    <div className="flex items-center space-x-2">
                      <Icon name={trendIcon?.name} size={16} color={trendIcon?.color} />
                      <span className="text-xs text-muted-foreground capitalize">{participant?.trend}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Sessions</p>
                      <p className="text-sm font-medium text-foreground">{participant?.totalSessions}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Avg. Engagement</p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getEngagementColor(participant?.averageEngagement)}`}>
                        {participant?.averageEngagement}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Last Session</p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getEngagementColor(participant?.lastEngagement)}`}>
                        {participant?.lastEngagement}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Consistency</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div 
                            className="h-2 rounded-full bg-primary" 
                            style={{ width: `${participant?.consistencyScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-foreground">{participant?.consistencyScore}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Top Performers</h3>
          <div className="space-y-3">
            {participantAnalysis?.filter(p => p?.averageEngagement === 'high')?.map((participant, index) => (
                <div key={participant?.id} className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-6 h-6 bg-success/10 rounded-full text-xs font-medium text-success">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{participant?.name}</p>
                    <p className="text-xs text-muted-foreground">{participant?.consistencyScore}% consistency</p>
                  </div>
                  <Icon name="Award" size={16} color="var(--color-success)" />
                </div>
              ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Needs Attention</h3>
          <div className="space-y-3">
            {participantAnalysis?.filter(p => p?.averageEngagement === 'low' || p?.trend === 'declining')?.map((participant) => (
                <div key={participant?.id} className="flex items-center space-x-3">
                  <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{participant?.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {participant?.averageEngagement} engagement, {participant?.trend} trend
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Review
                  </Button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-48">
          <Select
            options={timeRangeOptions}
            value={timeRange}
            onChange={setTimeRange}
            placeholder="Select time range"
          />
        </div>
        <div className="w-full sm:w-64">
          <Select
            options={viewTypeOptions}
            value={viewType}
            onChange={setViewType}
            placeholder="Select view type"
          />
        </div>
      </div>

      {/* Content */}
      {viewType === 'trends' && renderTrendsView()}
      {viewType === 'distribution' && renderDistributionView()}
      {viewType === 'participants' && renderParticipantsView()}
    </div>
  );
};

export default EngagementHistory;