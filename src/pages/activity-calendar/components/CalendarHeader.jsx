import React from 'react';
import Button from '../../../components/ui/Button';


const CalendarHeader = ({ 
  currentDate, 
  view, 
  onViewChange, 
  onNavigate, 
  onTodayClick,
  onAddActivity 
}) => {
  const formatDate = (date) => {
    const options = { 
      year: 'numeric', 
      month: 'long',
      ...(view === 'day' && { day: 'numeric' })
    };
    return date?.toLocaleDateString('en-US', options);
  };

  const viewOptions = [
    { key: 'day', label: 'Day', icon: 'Calendar' },
    { key: 'week', label: 'Week', icon: 'CalendarDays' },
    { key: 'month', label: 'Month', icon: 'CalendarRange' }
  ];

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
      {/* Date Navigation */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('PREV')}
            iconName="ChevronLeft"
            iconSize={16}
          >
            <span className="sr-only">Previous</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('NEXT')}
            iconName="ChevronRight"
            iconSize={16}
          >
            <span className="sr-only">Next</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onTodayClick}
            className="ml-2"
          >
            Today
          </Button>
        </div>
        
        <h1 className="text-2xl font-semibold text-foreground">
          {formatDate(currentDate)}
        </h1>
      </div>
      {/* View Controls and Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* View Toggle */}
        <div className="flex bg-muted rounded-lg p-1">
          {viewOptions?.map((option) => (
            <Button
              key={option?.key}
              variant={view === option?.key ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewChange(option?.key)}
              iconName={option?.icon}
              iconSize={16}
              className="flex-1 sm:flex-none"
            >
              {option?.label}
            </Button>
          ))}
        </div>

        {/* Add Activity Button */}
        <Button
          variant="default"
          onClick={onAddActivity}
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
          className="whitespace-nowrap"
        >
          Add Activity
        </Button>
      </div>
    </div>
  );
};

export default CalendarHeader;