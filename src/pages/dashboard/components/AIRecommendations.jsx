import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIRecommendations = ({ recommendations, onApplyRecommendation, onDismiss }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'low':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'activity':
        return 'Calendar';
      case 'engagement':
        return 'Heart';
      case 'schedule':
        return 'Clock';
      case 'resident':
        return 'User';
      default:
        return 'Lightbulb';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="Brain" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Recommendations</h3>
            <p className="text-sm text-muted-foreground">Personalized insights for better care</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {recommendations?.map((recommendation) => (
            <div key={recommendation?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-clinical">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 p-2 bg-primary/10 rounded-lg">
                  <Icon name={getRecommendationIcon(recommendation?.type)} size={16} className="text-primary" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-medium text-foreground">{recommendation?.title}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(recommendation?.priority)}`}>
                      {recommendation?.priority?.charAt(0)?.toUpperCase() + recommendation?.priority?.slice(1)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{recommendation?.description}</p>
                  
                  {recommendation?.insights && (
                    <div className="bg-muted/50 rounded-md p-3 mb-3">
                      <div className="flex items-start space-x-2">
                        <Icon name="TrendingUp" size={14} className="text-primary mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-foreground mb-1">Key Insight</p>
                          <p className="text-xs text-muted-foreground">{recommendation?.insights}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      {recommendation?.affectedResidents && (
                        <div className="flex items-center space-x-1">
                          <Icon name="Users" size={12} />
                          <span>{recommendation?.affectedResidents} residents</span>
                        </div>
                      )}
                      {recommendation?.confidence && (
                        <div className="flex items-center space-x-1">
                          <Icon name="Target" size={12} />
                          <span>{recommendation?.confidence}% confidence</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="xs"
                        iconName="X"
                        onClick={() => onDismiss(recommendation?.id)}
                      >
                        Dismiss
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        iconName="Check"
                        onClick={() => onApplyRecommendation(recommendation?.id)}
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {recommendations?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Brain" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-2">No new recommendations</p>
            <p className="text-sm text-muted-foreground">Check back later for AI-powered insights</p>
          </div>
        )}
        
        <div className="mt-6 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            fullWidth
          >
            View All Recommendations
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;