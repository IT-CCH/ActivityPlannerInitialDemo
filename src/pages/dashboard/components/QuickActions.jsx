import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onEmergencyAccess, onQuickAttendance, onAddActivity }) => {
  const navigate = useNavigate();

  const quickActionItems = [
    {
      id: 'add-activity',
      title: 'Add Activity',
      description: 'Schedule a new activity',
      icon: 'Plus',
      color: 'primary',
      onClick: onAddActivity
    },
    {
      id: 'mark-attendance',
      title: 'Quick Attendance',
      description: 'Mark resident attendance',
      icon: 'UserCheck',
      color: 'success',
      onClick: onQuickAttendance
    },
    {
      id: 'view-residents',
      title: 'Resident Profiles',
      description: 'Access resident information',
      icon: 'Users',
      color: 'secondary',
      onClick: () => navigate('/resident-management')
    },
    {
      id: 'emergency',
      title: 'Emergency Info',
      description: 'Quick access to critical data',
      icon: 'AlertTriangle',
      color: 'error',
      onClick: onEmergencyAccess
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary hover:bg-primary/20';
      case 'success':
        return 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200';
      case 'secondary':
        return 'bg-slate-100 text-slate-600 hover:bg-slate-200';
      case 'error':
        return 'bg-red-100 text-red-600 hover:bg-red-200';
      default:
        return 'bg-primary/10 text-primary hover:bg-primary/20';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="Zap" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
            <p className="text-sm text-muted-foreground">Fast access to common tasks</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {quickActionItems?.map((action) => (
            <button
              key={action?.id}
              onClick={action?.onClick}
              className={`p-4 rounded-lg border border-border transition-clinical hover:clinical-shadow-md text-left ${getColorClasses(action?.color)}`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Icon name={action?.icon} size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium mb-1">{action?.title}</h4>
                  <p className="text-xs opacity-80">{action?.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              variant="outline"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              onClick={() => navigate('/activity-calendar')}
              fullWidth
            >
              View Calendar
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="BarChart3"
              iconPosition="left"
              onClick={() => navigate('/reports-dashboard')}
              fullWidth
            >
              View Reports
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;