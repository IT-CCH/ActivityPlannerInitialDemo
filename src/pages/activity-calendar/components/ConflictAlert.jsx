import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConflictAlert = ({ 
  conflicts, 
  onResolve, 
  onDismiss,
  isVisible 
}) => {
  if (!isVisible || conflicts?.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 w-96 bg-card border border-warning rounded-lg clinical-shadow-lg z-40">
      <div className="p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <Icon name="AlertTriangle" size={20} className="text-warning" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Scheduling Conflicts Detected
            </h4>
            
            <div className="space-y-2 mb-3">
              {conflicts?.slice(0, 3)?.map((conflict, index) => (
                <div key={index} className="text-xs text-muted-foreground">
                  <span className="font-medium">{conflict?.activity}</span> conflicts with{' '}
                  <span className="font-medium">{conflict?.conflictsWith}</span>
                  {conflict?.reason && (
                    <span className="block text-warning">
                      {conflict?.reason}
                    </span>
                  )}
                </div>
              ))}
              
              {conflicts?.length > 3 && (
                <div className="text-xs text-muted-foreground">
                  +{conflicts?.length - 3} more conflicts
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="xs"
                onClick={onResolve}
                iconName="Settings"
                iconSize={14}
              >
                Resolve
              </Button>
              
              <Button
                variant="ghost"
                size="xs"
                onClick={onDismiss}
                iconName="X"
                iconSize={14}
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConflictAlert;