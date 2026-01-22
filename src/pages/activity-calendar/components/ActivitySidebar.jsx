import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivitySidebar = ({ 
  todaysActivities, 
  upcomingDeadlines, 
  onActivityClick,
  onQuickAssign 
}) => {
  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getActivityTypeColor = (type) => {
    const colors = {
      'Physical': 'bg-blue-100 text-blue-800',
      'Mental': 'bg-purple-100 text-purple-800',
      'Social': 'bg-green-100 text-green-800',
      'Creative': 'bg-orange-100 text-orange-800',
      'Therapeutic': 'bg-red-100 text-red-800'
    };
    return colors?.[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="w-full lg:w-80 bg-card border border-border rounded-lg clinical-shadow">
      <div className="p-6">
        {/* Today's Activities */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center">
              <Icon name="Clock" size={20} className="mr-2 text-primary" />
              Today's Activities
            </h3>
            <span className="text-sm text-muted-foreground">
              {todaysActivities?.length} scheduled
            </span>
          </div>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {todaysActivities?.length > 0 ? (
              todaysActivities?.map((activity) => (
                <div
                  key={activity?.id}
                  className="p-3 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-clinical cursor-pointer"
                  onClick={() => onActivityClick(activity)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground text-sm leading-tight">
                      {activity?.title}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActivityTypeColor(activity?.type)}`}>
                      {activity?.type}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-xs text-muted-foreground mb-2">
                    <Icon name="Clock" size={14} className="mr-1" />
                    {formatTime(activity?.start)} - {formatTime(activity?.end)}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Icon name="Users" size={14} className="mr-1" />
                      {activity?.assignedResidents} residents
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Icon name="User" size={14} className="mr-1" />
                      {activity?.staff}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Icon name="Calendar" size={32} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">No activities scheduled for today</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center">
              <Icon name="AlertCircle" size={20} className="mr-2 text-warning" />
              Upcoming Deadlines
            </h3>
          </div>
          
          <div className="space-y-3">
            {upcomingDeadlines?.length > 0 ? (
              upcomingDeadlines?.map((deadline) => (
                <div
                  key={deadline?.id}
                  className="p-3 bg-warning/10 border border-warning/20 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-foreground text-sm">
                      {deadline?.title}
                    </h4>
                    <span className="text-xs text-warning font-medium">
                      {deadline?.daysLeft} days
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Due: {deadline?.dueDate}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <Icon name="CheckCircle" size={24} className="mx-auto text-success mb-2" />
                <p className="text-sm text-muted-foreground">All caught up!</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Zap" size={20} className="mr-2 text-accent" />
            Quick Actions
          </h3>
          
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="UserPlus"
              iconPosition="left"
              iconSize={16}
              onClick={onQuickAssign}
            >
              Quick Assign Residents
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Copy"
              iconPosition="left"
              iconSize={16}
            >
              Copy Last Week's Schedule
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Download"
              iconPosition="left"
              iconSize={16}
            >
              Export Calendar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitySidebar;