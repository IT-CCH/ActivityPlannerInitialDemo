import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InsightsSummary = ({ insights, onExportReport, onViewFullAnalysis }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'trending_up': return 'TrendingUp';
      case 'trending_down': return 'TrendingDown';
      case 'alert': return 'AlertTriangle';
      case 'success': return 'CheckCircle';
      case 'info': return 'Info';
      default: return 'BarChart3';
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'trending_up': return 'text-green-600';
      case 'trending_down': return 'text-red-600';
      case 'alert': return 'text-yellow-600';
      case 'success': return 'text-green-600';
      case 'info': return 'text-blue-600';
      default: return 'text-primary';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Brain" size={24} className="text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">AI Insights Summary</h3>
              <p className="text-sm text-muted-foreground">
                Generated on {new Date()?.toLocaleDateString()} at {new Date()?.toLocaleTimeString()}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onExportReport}
              iconName="Download"
              iconPosition="left"
            >
              Export Report
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={onViewFullAnalysis}
              iconName="Eye"
              iconPosition="left"
            >
              Full Analysis
            </Button>
          </div>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="p-6 border-b border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Users" size={24} className="text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{insights?.metrics?.totalResidents}</p>
            <p className="text-sm text-muted-foreground">Residents Analyzed</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Lightbulb" size={24} className="text-accent" />
            </div>
            <p className="text-2xl font-bold text-foreground">{insights?.metrics?.recommendationsGenerated}</p>
            <p className="text-sm text-muted-foreground">Recommendations</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="AlertTriangle" size={24} className="text-warning" />
            </div>
            <p className="text-2xl font-bold text-foreground">{insights?.metrics?.trendsDetected}</p>
            <p className="text-sm text-muted-foreground">Trends Detected</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Target" size={24} className="text-success" />
            </div>
            <p className="text-2xl font-bold text-foreground">{insights?.metrics?.averageConfidence}%</p>
            <p className="text-sm text-muted-foreground">Avg Confidence</p>
          </div>
        </div>
      </div>
      {/* Key Insights */}
      <div className="p-6">
        <h4 className="font-medium text-foreground mb-4">Key Insights</h4>
        <div className="space-y-4">
          {insights?.keyInsights?.map((insight, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted rounded-md">
              <Icon 
                name={getInsightIcon(insight?.type)} 
                size={20} 
                className={getInsightColor(insight?.type)} 
              />
              <div className="flex-1">
                <p className="font-medium text-foreground mb-1">{insight?.title}</p>
                <p className="text-sm text-muted-foreground">{insight?.description}</p>
                {insight?.impact && (
                  <div className="mt-2">
                    <span className="text-xs font-medium text-primary">Impact: </span>
                    <span className="text-xs text-muted-foreground">{insight?.impact}</span>
                  </div>
                )}
              </div>
              {insight?.priority && (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  insight?.priority === 'High' ? 'bg-red-100 text-red-700' :
                  insight?.priority === 'Medium'? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {insight?.priority}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Recommendations Summary */}
      <div className="p-6 border-t border-border">
        <h4 className="font-medium text-foreground mb-4">Recommendation Categories</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights?.recommendationCategories?.map((category, index) => (
            <div key={index} className="p-4 border border-border rounded-md">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-foreground">{category?.name}</h5>
                <span className="text-lg font-bold text-primary">{category?.count}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{category?.description}</p>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary rounded-full h-2 transition-all duration-300"
                    style={{ width: `${category?.percentage}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{category?.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Action Items */}
      <div className="p-6 border-t border-border bg-muted/50">
        <h4 className="font-medium text-foreground mb-3">Recommended Actions</h4>
        <div className="space-y-2">
          {insights?.actionItems?.map((action, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Icon name="ArrowRight" size={16} className="text-primary" />
              <span className="text-sm text-foreground">{action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsSummary;