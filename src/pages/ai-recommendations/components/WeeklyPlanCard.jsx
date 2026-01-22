import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeeklyPlanCard = ({ plan, onGenerate, onCustomize, onExport }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    await onGenerate();
    setIsGenerating(false);
  };

  const getDayActivities = (dayIndex) => {
    return plan?.activities?.filter(activity => activity?.dayIndex === dayIndex);
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">Weekly Activity Plan</h3>
            <p className="text-sm text-muted-foreground">
              AI-generated schedule for {plan?.dateRange} • {plan?.totalActivities} activities planned
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              iconName="Download"
              iconPosition="left"
            >
              Export
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleGenerate}
              loading={isGenerating}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Regenerate
            </Button>
          </div>
        </div>
      </div>
      {/* Weekly Calendar Grid */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {days?.map((day, dayIndex) => {
            const dayActivities = getDayActivities(dayIndex);
            return (
              <div key={day} className="border border-border rounded-md p-3 min-h-[200px]">
                <h4 className="font-medium text-foreground mb-3 text-center">{day}</h4>
                <div className="space-y-2">
                  {dayActivities?.map((activity, index) => (
                    <div
                      key={index}
                      className="p-2 bg-primary/10 rounded-md border-l-2 border-primary"
                    >
                      <p className="text-xs font-medium text-foreground">{activity?.time}</p>
                      <p className="text-sm text-foreground mb-1">{activity?.name}</p>
                      <p className="text-xs text-muted-foreground">{activity?.participants} participants</p>
                      <div className="flex items-center mt-1">
                        <Icon name="MapPin" size={10} className="text-muted-foreground mr-1" />
                        <span className="text-xs text-muted-foreground">{activity?.location}</span>
                      </div>
                    </div>
                  ))}
                  {dayActivities?.length === 0 && (
                    <div className="text-center py-8">
                      <Icon name="Calendar" size={24} className="text-muted-foreground mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">No activities planned</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Plan Statistics */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted rounded-md">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{plan?.stats?.totalResidents}</p>
            <p className="text-xs text-muted-foreground">Residents Included</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{plan?.stats?.averageEngagement}%</p>
            <p className="text-xs text-muted-foreground">Predicted Engagement</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-warning">{plan?.stats?.staffRequired}</p>
            <p className="text-xs text-muted-foreground">Staff Members Needed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary">{plan?.stats?.resourcesNeeded}</p>
            <p className="text-xs text-muted-foreground">Resources Required</p>
          </div>
        </div>
      </div>
      {/* Customize Button */}
      <div className="px-6 pb-6">
        <Button
          variant="outline"
          fullWidth
          onClick={onCustomize}
          iconName="Settings"
          iconPosition="left"
        >
          Customize Plan
        </Button>
      </div>
    </div>
  );
};

export default WeeklyPlanCard;