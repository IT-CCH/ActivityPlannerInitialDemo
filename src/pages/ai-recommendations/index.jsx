import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RecommendationCard from './components/RecommendationCard';
import WeeklyPlanCard from './components/WeeklyPlanCard';
import TrendAlert from './components/TrendAlert';
import FilterPanel from './components/FilterPanel';
import InsightsSummary from './components/InsightsSummary';

const AIRecommendations = () => {
  const [activeTab, setActiveTab] = useState('recommendations');
  const [filters, setFilters] = useState({
    demographics: [],
    activityTypes: [],
    engagementGoals: [],
    confidenceLevel: []
  });
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for recommendations
  const mockRecommendations = [
    {
      id: 1,
      title: "Music Therapy Session",
      description: "Personalized music therapy focusing on 1960s classics to improve mood and social engagement",
      confidence: 87,
      resident: {
        name: "Margaret Thompson",
        age: 78,
        conditions: ["Mild Dementia", "Arthritis"]
      },
      expectedOutcome: 85,
      timeline: "2 weeks",
      difficulty: "Easy",
      reasoning: "Margaret has shown consistent positive response to music activities, particularly songs from her youth. Her engagement scores increase by 40% during music sessions, and she often sings along, indicating strong emotional connection.",
      resources: ["Bluetooth Speaker", "Music Playlist", "Comfortable Seating"],
      staffSuggestion: "Activity Coordinator with music therapy background preferred"
    },
    {
      id: 2,
      title: "Gentle Gardening Activity",
      description: "Indoor herb gardening with sensory focus to enhance cognitive function and provide therapeutic benefits",
      confidence: 92,
      resident: {
        name: "Robert Chen",
        age: 82,
        conditions: ["Parkinson\'s Disease", "Depression"]
      },
      expectedOutcome: 78,
      timeline: "1 week",
      difficulty: "Medium",
      reasoning: "Robert\'s background in agriculture and his positive response to nature-based activities make this an ideal match. Gardening activities have shown to reduce his anxiety levels and improve fine motor skills.",
      resources: ["Herb Seeds", "Small Pots", "Potting Soil", "Watering Can"],
      staffSuggestion: "Occupational Therapist or trained activity assistant"
    },
    {
      id: 3,
      title: "Memory Lane Photo Sharing",
      description: "Interactive photo sharing session focusing on local history and personal memories",
      confidence: 74,
      resident: {
        name: "Dorothy Williams",
        age: 85,
        conditions: ["Moderate Dementia", "Hearing Loss"]
      },
      expectedOutcome: 82,
      timeline: "3 days",
      difficulty: "Easy",
      reasoning: "Dorothy responds well to visual stimuli and shows increased alertness when discussing past events. Photo-based activities help maintain her cognitive function and encourage social interaction.",
      resources: ["Historical Photos", "Personal Photo Albums", "Large Display Screen"],
      staffSuggestion: "Social worker or activity coordinator familiar with local history"
    }
  ];

  // Mock data for weekly plan
  const mockWeeklyPlan = {
    dateRange: "December 9-15, 2024",
    totalActivities: 28,
    activities: [
      { dayIndex: 0, time: "10:00 AM", name: "Morning Exercise", participants: 12, location: "Main Hall" },
      { dayIndex: 0, time: "2:00 PM", name: "Art Therapy", participants: 8, location: "Art Room" },
      { dayIndex: 0, time: "4:00 PM", name: "Music Hour", participants: 15, location: "Lounge" },
      { dayIndex: 1, time: "9:30 AM", name: "Gardening Club", participants: 6, location: "Garden" },
      { dayIndex: 1, time: "1:00 PM", name: "Book Reading", participants: 10, location: "Library" },
      { dayIndex: 1, time: "3:30 PM", name: "Bingo Game", participants: 18, location: "Main Hall" },
      { dayIndex: 2, time: "10:30 AM", name: "Cooking Class", participants: 8, location: "Kitchen" },
      { dayIndex: 2, time: "2:30 PM", name: "Memory Games", participants: 12, location: "Activity Room" },
      { dayIndex: 3, time: "11:00 AM", name: "Physical Therapy", participants: 5, location: "Therapy Room" },
      { dayIndex: 3, time: "3:00 PM", name: "Movie Afternoon", participants: 20, location: "Theater" },
      { dayIndex: 4, time: "10:00 AM", name: "Craft Workshop", participants: 10, location: "Art Room" },
      { dayIndex: 4, time: "4:00 PM", name: "Social Hour", participants: 25, location: "Lounge" },
      { dayIndex: 5, time: "2:00 PM", name: "Live Entertainment", participants: 30, location: "Main Hall" },
      { dayIndex: 6, time: "11:00 AM", name: "Family Visit Time", participants: 15, location: "Visiting Room" }
    ],
    stats: {
      totalResidents: 45,
      averageEngagement: 78,
      staffRequired: 12,
      resourcesNeeded: 8
    }
  };

  // Mock data for trend alerts
  const mockTrendAlerts = [
    {
      id: 1,
      title: "Declining Engagement in Physical Activities",
      description: "Several residents showing reduced participation in exercise and movement-based activities",
      severity: "High",
      affectedResidents: [
        { name: "John Smith", age: 79 },
        { name: "Mary Johnson", age: 83 },
        { name: "William Brown", age: 76 },
        { name: "Patricia Davis", age: 81 }
      ],
      metrics: {
        engagementDrop: 35,
        timeframe: "3 weeks",
        activitiesAffected: 8
      },
      analysis: "Analysis shows a consistent decline in physical activity participation over the past three weeks. Weather changes and recent flu outbreak may be contributing factors. Residents are showing preference for seated activities.",
      suggestions: [
        "Introduce chair-based exercise programs",
        "Offer indoor walking groups during bad weather",
        "Consider gentle stretching sessions",
        "Implement buddy system for motivation"
      ],
      historicalContext: "Similar patterns observed during winter months in previous years. Early intervention typically shows 60% improvement in re-engagement rates."
    },
    {
      id: 2,
      title: "Increased Social Isolation Indicators",
      description: "AI detected patterns suggesting some residents may be experiencing increased social isolation",
      severity: "Medium",
      affectedResidents: [
        { name: "Eleanor Martinez", age: 88 },
        { name: "George Wilson", age: 74 }
      ],
      metrics: {
        engagementDrop: 22,
        timeframe: "2 weeks",
        activitiesAffected: 5
      },
      analysis: "Residents showing decreased participation in group activities and increased time spent alone. Communication patterns suggest possible mood changes or health concerns affecting social engagement.",
      suggestions: [
        "Schedule one-on-one check-ins",
        "Introduce small group activities",
        "Consider pet therapy sessions",
        "Arrange family video calls"
      ],
      historicalContext: "Early identification of social isolation has led to successful interventions in 80% of similar cases over the past year."
    }
  ];

  // Mock data for insights summary
  const mockInsights = {
    metrics: {
      totalResidents: 45,
      recommendationsGenerated: 23,
      trendsDetected: 7,
      averageConfidence: 81
    },
    keyInsights: [
      {
        type: "trending_up",
        title: "Creative Activities Showing Strong Growth",
        description: "Art therapy and craft workshops have seen 45% increase in participation over the last month",
        impact: "Improved mood scores and increased social interaction",
        priority: "High"
      },
      {
        type: "alert",
        title: "Weather Impact on Outdoor Activities",
        description: "Recent weather changes have reduced outdoor activity participation by 30%",
        impact: "Need for alternative indoor physical activities",
        priority: "Medium"
      },
      {
        type: "success",
        title: "Music Therapy Success Rate",
        description: "Music-based activities maintain 90% resident satisfaction and engagement",
        impact: "Consider expanding music program offerings",
        priority: "Low"
      }
    ],
    recommendationCategories: [
      {
        name: "Physical Wellness",
        count: 8,
        description: "Activities focused on maintaining and improving physical health",
        percentage: 35
      },
      {
        name: "Cognitive Stimulation",
        count: 7,
        description: "Mental exercises and brain training activities",
        percentage: 30
      },
      {
        name: "Social Engagement",
        count: 8,
        description: "Group activities and social interaction opportunities",
        percentage: 35
      }
    ],
    actionItems: [
      "Review and update physical activity programs for winter season",
      "Implement new music therapy sessions based on resident preferences",
      "Schedule additional staff training for cognitive stimulation activities",
      "Consider expanding art therapy program due to high engagement rates"
    ]
  };

  const tabs = [
    { id: 'recommendations', label: 'Recommendations', icon: 'Lightbulb' },
    { id: 'weekly-plan', label: 'Weekly Plan', icon: 'Calendar' },
    { id: 'trends', label: 'Trend Alerts', icon: 'TrendingUp' },
    { id: 'insights', label: 'Insights', icon: 'BarChart3' }
  ];

  const handleFilterChange = (category, values) => {
    setFilters(prev => ({
      ...prev,
      [category]: values
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      demographics: [],
      activityTypes: [],
      engagementGoals: [],
      confidenceLevel: []
    });
  };

  const handleApplyFilters = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setShowFilters(false);
    }, 1000);
  };

  const handleAcceptRecommendation = (id) => {
    console.log('Accepting recommendation:', id);
    // Implementation for accepting recommendation
  };

  const handleDismissRecommendation = (id) => {
    console.log('Dismissing recommendation:', id);
    // Implementation for dismissing recommendation
  };

  const handleRecommendationFeedback = (id, rating) => {
    console.log('Feedback for recommendation:', id, 'Rating:', rating);
    // Implementation for feedback
  };

  const handleGenerateWeeklyPlan = () => {
    console.log('Generating new weekly plan');
    // Implementation for generating weekly plan
  };

  const handleCustomizeWeeklyPlan = () => {
    console.log('Customizing weekly plan');
    // Implementation for customizing plan
  };

  const handleExportWeeklyPlan = () => {
    console.log('Exporting weekly plan');
    // Implementation for exporting plan
  };

  const handleViewTrendDetails = (id) => {
    console.log('Viewing trend details:', id);
    // Implementation for viewing trend details
  };

  const handleCreateIntervention = (id) => {
    console.log('Creating intervention for trend:', id);
    // Implementation for creating intervention
  };

  const handleDismissTrendAlert = (id) => {
    console.log('Dismissing trend alert:', id);
    // Implementation for dismissing alert
  };

  const handleExportInsightsReport = () => {
    console.log('Exporting insights report');
    // Implementation for exporting report
  };

  const handleViewFullAnalysis = () => {
    console.log('Viewing full analysis');
    // Implementation for viewing full analysis
  };

  useEffect(() => {
    // Set page title
    document.title = 'AI Recommendations - CareHome Activities Planner';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">AI Recommendations</h1>
                <p className="text-muted-foreground">
                  Intelligent activity suggestions and personalized engagement strategies powered by machine learning
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  iconName="Filter"
                  iconPosition="left"
                >
                  Filters
                </Button>
                <Button
                  variant="default"
                  iconName="RefreshCw"
                  iconPosition="left"
                  loading={isLoading}
                >
                  Refresh AI Analysis
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-clinical ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span>{tab?.label}</span>
                    {tab?.id === 'trends' && mockTrendAlerts?.length > 0 && (
                      <span className="bg-red-500 text-white rounded-full text-xs px-2 py-1 min-w-[20px] h-5 flex items-center justify-center">
                        {mockTrendAlerts?.length}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            {showFilters && (
              <div className="lg:col-span-1">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  onApplyFilters={handleApplyFilters}
                />
              </div>
            )}

            {/* Main Content */}
            <div className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}>
              {/* Recommendations Tab */}
              {activeTab === 'recommendations' && (
                <div className="space-y-6">
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="text-center">
                        <Icon name="Loader2" size={32} className="text-primary animate-spin mx-auto mb-4" />
                        <p className="text-muted-foreground">Analyzing resident data and generating recommendations...</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-foreground">
                          Personalized Activity Recommendations ({mockRecommendations?.length})
                        </h2>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Icon name="Clock" size={16} />
                          <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
                        </div>
                      </div>
                      
                      {mockRecommendations?.map((recommendation) => (
                        <RecommendationCard
                          key={recommendation?.id}
                          recommendation={recommendation}
                          onAccept={handleAcceptRecommendation}
                          onDismiss={handleDismissRecommendation}
                          onFeedback={handleRecommendationFeedback}
                        />
                      ))}
                    </>
                  )}
                </div>
              )}

              {/* Weekly Plan Tab */}
              {activeTab === 'weekly-plan' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-foreground">AI-Generated Weekly Activity Plan</h2>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="Sparkles" size={16} />
                      <span>Optimized for maximum engagement</span>
                    </div>
                  </div>
                  
                  <WeeklyPlanCard
                    plan={mockWeeklyPlan}
                    onGenerate={handleGenerateWeeklyPlan}
                    onCustomize={handleCustomizeWeeklyPlan}
                    onExport={handleExportWeeklyPlan}
                  />
                </div>
              )}

              {/* Trend Alerts Tab */}
              {activeTab === 'trends' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-foreground">
                      Engagement Trend Alerts ({mockTrendAlerts?.length})
                    </h2>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="Activity" size={16} />
                      <span>Real-time monitoring active</span>
                    </div>
                  </div>
                  
                  {mockTrendAlerts?.length > 0 ? (
                    mockTrendAlerts?.map((alert) => (
                      <TrendAlert
                        key={alert?.id}
                        alert={alert}
                        onViewDetails={handleViewTrendDetails}
                        onCreateIntervention={handleCreateIntervention}
                        onDismiss={handleDismissTrendAlert}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Icon name="CheckCircle" size={48} className="text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-foreground mb-2">No Active Alerts</h3>
                      <p className="text-muted-foreground">All engagement trends are within normal parameters</p>
                    </div>
                  )}
                </div>
              )}

              {/* Insights Tab */}
              {activeTab === 'insights' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-foreground">Comprehensive AI Insights</h2>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="Database" size={16} />
                      <span>Based on 30 days of data</span>
                    </div>
                  </div>
                  
                  <InsightsSummary
                    insights={mockInsights}
                    onExportReport={handleExportInsightsReport}
                    onViewFullAnalysis={handleViewFullAnalysis}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIRecommendations;