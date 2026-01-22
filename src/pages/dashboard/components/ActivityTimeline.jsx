import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityTimeline = ({ activities, onMarkAttendance, onViewDetails }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'upcoming':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const formatTime = (time) => {
    return new Date(`2024-01-01T${time}`)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Today's Activities</h3>
          <span className="text-sm text-muted-foreground">
            {new Date()?.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity, index) => (
            <div key={activity?.id} className="relative">
              {/* Timeline line */}
              {index < activities?.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
              )}
              
              <div className="flex items-start space-x-4">
                {/* Timeline dot */}
                <div className={`flex-shrink-0 w-3 h-3 rounded-full mt-2 ${
                  activity?.status === 'completed' ? 'bg-emerald-500' :
                  activity?.status === 'in-progress' ? 'bg-blue-500' :
                  activity?.status === 'upcoming' ? 'bg-amber-500' : 'bg-slate-400'
                }`}></div>
                
                {/* Activity content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-base font-medium text-foreground">{activity?.name}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(activity?.status)}`}>
                          {activity?.status?.charAt(0)?.toUpperCase() + activity?.status?.slice(1)}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={14} />
                          <span>{formatTime(activity?.startTime)} - {formatTime(activity?.endTime)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="MapPin" size={14} />
                          <span>{activity?.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Users" size={14} />
                          <span>{activity?.assignedResidents} residents</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{activity?.description}</p>
                      
                      <div className="flex items-center space-x-2">
                        {activity?.status === 'in-progress' && (
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="UserCheck"
                            iconPosition="left"
                            onClick={() => onMarkAttendance(activity?.id)}
                          >
                            Mark Attendance
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Eye"
                          iconPosition="left"
                          onClick={() => onViewDetails(activity?.id)}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{activity?.staffAssigned}</p>
                        <p className="text-xs text-muted-foreground">Staff Assigned</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {activities?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No activities scheduled for today</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityTimeline;