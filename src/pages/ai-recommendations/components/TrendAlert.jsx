import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendAlert = ({ alert, onViewDetails, onCreateIntervention, onDismiss }) => {
  const [showDetails, setShowDetails] = useState(false);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'border-red-200 bg-red-50';
      case 'Medium': return 'border-yellow-200 bg-yellow-50';
      case 'Low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'High': return 'AlertTriangle';
      case 'Medium': return 'AlertCircle';
      case 'Low': return 'Info';
      default: return 'Bell';
    }
  };

  const getSeverityTextColor = (severity) => {
    switch (severity) {
      case 'High': return 'text-red-700';
      case 'Medium': return 'text-yellow-700';
      case 'Low': return 'text-blue-700';
      default: return 'text-gray-700';
    }
  };

  return (
    <div className={`border rounded-lg p-4 ${getSeverityColor(alert?.severity)} transition-clinical`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <Icon 
            name={getSeverityIcon(alert?.severity)} 
            size={20} 
            className={getSeverityTextColor(alert?.severity)} 
          />
          <div>
            <h4 className={`font-medium ${getSeverityTextColor(alert?.severity)}`}>
              {alert?.title}
            </h4>
            <p className="text-sm text-muted-foreground">{alert?.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityTextColor(alert?.severity)} bg-white/50`}>
            {alert?.severity} Priority
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
          >
            <Icon name={showDetails ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>
      </div>
      {/* Affected Residents */}
      <div className="mb-3">
        <p className="text-sm font-medium text-foreground mb-2">Affected Residents:</p>
        <div className="flex flex-wrap gap-2">
          {alert?.affectedResidents?.slice(0, 3)?.map((resident, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white/70 rounded-md px-2 py-1">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {resident?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                </span>
              </div>
              <span className="text-sm text-foreground">{resident?.name}</span>
            </div>
          ))}
          {alert?.affectedResidents?.length > 3 && (
            <span className="text-sm text-muted-foreground px-2 py-1">
              +{alert?.affectedResidents?.length - 3} more
            </span>
          )}
        </div>
      </div>
      {/* Trend Data */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <p className="text-lg font-bold text-red-600">{alert?.metrics?.engagementDrop}%</p>
          <p className="text-xs text-muted-foreground">Engagement Drop</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-primary">{alert?.metrics?.timeframe}</p>
          <p className="text-xs text-muted-foreground">Time Period</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-accent">{alert?.metrics?.activitiesAffected}</p>
          <p className="text-xs text-muted-foreground">Activities Affected</p>
        </div>
      </div>
      {/* Expanded Details */}
      {showDetails && (
        <div className="border-t border-white/50 pt-3 mb-4 space-y-3">
          <div>
            <h5 className="font-medium text-foreground mb-2">Trend Analysis</h5>
            <p className="text-sm text-muted-foreground">{alert?.analysis}</p>
          </div>
          
          <div>
            <h5 className="font-medium text-foreground mb-2">Suggested Interventions</h5>
            <ul className="space-y-1">
              {alert?.suggestions?.map((suggestion, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                  <Icon name="ArrowRight" size={12} className="mt-1 text-primary" />
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-medium text-foreground mb-2">Historical Context</h5>
            <p className="text-sm text-muted-foreground">{alert?.historicalContext}</p>
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-white/50">
        <div className="flex items-center space-x-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => onCreateIntervention(alert?.id)}
            iconName="Plus"
            iconPosition="left"
          >
            Create Intervention
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(alert?.id)}
            iconName="Eye"
            iconPosition="left"
          >
            View Details
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDismiss(alert?.id)}
          iconName="X"
          iconPosition="left"
        >
          Dismiss
        </Button>
      </div>
    </div>
  );
};

export default TrendAlert;