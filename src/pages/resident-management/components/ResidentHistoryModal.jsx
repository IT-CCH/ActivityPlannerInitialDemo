import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ResidentHistoryModal = ({ isOpen, onClose, resident }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('30');

  if (!isOpen || !resident) return null;

  const periodOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 3 months' },
    { value: '365', label: 'Last year' }
  ];

  const mockActivityHistory = [
    {
      id: 1,
      date: '2025-01-03',
      activity: 'Morning Exercise',
      duration: '30 minutes',
      engagement: 'High',
      notes: 'Participated enthusiastically, led group stretches'
    },
    {
      id: 2,
      date: '2025-01-02',
      activity: 'Art Therapy',
      duration: '45 minutes',
      engagement: 'Medium',
      notes: 'Enjoyed painting, worked on landscape piece'
    },
    {
      id: 3,
      date: '2025-01-01',
      activity: 'Music Therapy',
      duration: '60 minutes',
      engagement: 'High',
      notes: 'Sang along to favorite songs, very engaged'
    },
    {
      id: 4,
      date: '2024-12-31',
      activity: 'Reading Circle',
      duration: '40 minutes',
      engagement: 'Low',
      notes: 'Seemed tired, left early'
    },
    {
      id: 5,
      date: '2024-12-30',
      activity: 'Gardening Club',
      duration: '50 minutes',
      engagement: 'High',
      notes: 'Helped plant winter flowers, very knowledgeable'
    }
  ];

  const mockEngagementTrends = {
    totalActivities: 24,
    averageEngagement: 'Medium',
    mostEngagedActivity: 'Music Therapy',
    leastEngagedActivity: 'Reading Circle',
    attendanceRate: '85%'
  };

  const getEngagementBadge = (level) => {
    const badges = {
      High: 'bg-success/10 text-success border-success/20',
      Medium: 'bg-warning/10 text-warning border-warning/20',
      Low: 'bg-error/10 text-error border-error/20'
    };
    return badges?.[level] || badges?.Medium;
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-lg border border-border clinical-shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-medium">
                {resident?.name?.split(' ')?.map(n => n?.[0])?.join('')}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{resident?.name}</h2>
              <p className="text-muted-foreground">Activity History & Engagement</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Period Selector */}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">Engagement Overview</h3>
              <Select
                options={periodOptions}
                value={selectedPeriod}
                onChange={setSelectedPeriod}
                className="w-48"
              />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Calendar" size={20} className="text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">Total Activities</span>
                </div>
                <div className="text-2xl font-semibold text-foreground">{mockEngagementTrends?.totalActivities}</div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={20} className="text-success" />
                  <span className="text-sm font-medium text-muted-foreground">Attendance Rate</span>
                </div>
                <div className="text-2xl font-semibold text-foreground">{mockEngagementTrends?.attendanceRate}</div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Heart" size={20} className="text-accent" />
                  <span className="text-sm font-medium text-muted-foreground">Avg. Engagement</span>
                </div>
                <div className="text-2xl font-semibold text-foreground">{mockEngagementTrends?.averageEngagement}</div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Star" size={20} className="text-warning" />
                  <span className="text-sm font-medium text-muted-foreground">Favorite Activity</span>
                </div>
                <div className="text-sm font-semibold text-foreground">{mockEngagementTrends?.mostEngagedActivity}</div>
              </div>
            </div>

            {/* Activity History */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Recent Activity History</h3>
              
              <div className="space-y-3">
                {mockActivityHistory?.map((activity) => (
                  <div key={activity?.id} className="bg-muted/30 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-medium text-foreground">{activity?.activity}</h4>
                          <span className={`px-2 py-1 text-xs rounded-md border ${getEngagementBadge(activity?.engagement)}`}>
                            {activity?.engagement}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center space-x-1">
                            <Icon name="Calendar" size={14} />
                            <span>{formatDate(activity?.date)}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Icon name="Clock" size={14} />
                            <span>{activity?.duration}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {activity?.notes && (
                      <div className="mt-3 p-3 bg-background/50 rounded-md">
                        <p className="text-sm text-foreground">{activity?.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Brain" size={20} className="text-accent" />
                <h3 className="font-medium text-foreground">AI Engagement Insights</h3>
              </div>
              <div className="space-y-2 text-sm text-foreground">
                <p>• {resident?.name} shows highest engagement during music-based activities (92% participation rate)</p>
                <p>• Morning activities (9-11 AM) result in 35% better engagement than afternoon sessions</p>
                <p>• Recommended activities: Music therapy, gardening, and group exercise based on interest patterns</p>
                <p>• Consider reducing reading-based activities as engagement has declined 20% over the past month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border bg-muted/30">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
          >
            Export Report
          </Button>
          <Button
            variant="default"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResidentHistoryModal;