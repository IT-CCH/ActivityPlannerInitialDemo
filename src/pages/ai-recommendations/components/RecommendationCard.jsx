import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationCard = ({ recommendation, onAccept, onDismiss, onFeedback }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(null);

  const getConfidenceColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Easy': return 'text-green-600 bg-green-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Hard': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handleFeedback = (rating) => {
    setFeedbackRating(rating);
    onFeedback(recommendation?.id, rating);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 clinical-shadow hover:clinical-shadow-md transition-clinical">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <Icon name="Brain" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">{recommendation?.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(recommendation?.confidence)}`}>
              {recommendation?.confidence}% confidence
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{recommendation?.description}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
          >
            <Icon name={showDetails ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>
      </div>
      {/* Resident Info */}
      <div className="flex items-center space-x-3 mb-4 p-3 bg-muted rounded-md">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white font-medium text-sm">
            {recommendation?.resident?.name?.split(' ')?.map(n => n?.[0])?.join('')}
          </span>
        </div>
        <div>
          <p className="font-medium text-foreground">{recommendation?.resident?.name}</p>
          <p className="text-sm text-muted-foreground">
            Age {recommendation?.resident?.age} • {recommendation?.resident?.conditions?.join(', ')}
          </p>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">{recommendation?.expectedOutcome}%</p>
          <p className="text-xs text-muted-foreground">Expected Engagement</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-accent">{recommendation?.timeline}</p>
          <p className="text-xs text-muted-foreground">Implementation</p>
        </div>
        <div className="text-center">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recommendation?.difficulty)}`}>
            {recommendation?.difficulty}
          </span>
          <p className="text-xs text-muted-foreground mt-1">Difficulty</p>
        </div>
      </div>
      {/* Expanded Details */}
      {showDetails && (
        <div className="border-t border-border pt-4 mb-4 space-y-4">
          <div>
            <h4 className="font-medium text-foreground mb-2">AI Reasoning</h4>
            <p className="text-sm text-muted-foreground">{recommendation?.reasoning}</p>
          </div>
          
          <div>
            <h4 className="font-medium text-foreground mb-2">Required Resources</h4>
            <div className="flex flex-wrap gap-2">
              {recommendation?.resources?.map((resource, index) => (
                <span key={index} className="px-2 py-1 bg-secondary/20 text-secondary rounded-md text-xs">
                  {resource}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-2">Staff Assignment</h4>
            <p className="text-sm text-muted-foreground">{recommendation?.staffSuggestion}</p>
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => onAccept(recommendation?.id)}
            iconName="Check"
            iconPosition="left"
          >
            Accept
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDismiss(recommendation?.id)}
            iconName="X"
            iconPosition="left"
          >
            Dismiss
          </Button>
        </div>

        {/* Feedback Rating */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-muted-foreground">Rate:</span>
          {[1, 2, 3, 4, 5]?.map((rating) => (
            <button
              key={rating}
              onClick={() => handleFeedback(rating)}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-clinical ${
                feedbackRating >= rating
                  ? 'bg-yellow-400 text-white' :'bg-muted hover:bg-yellow-100 text-muted-foreground'
              }`}
            >
              <Icon name="Star" size={12} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;