import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import ParticipationChart from './components/ParticipationChart';
import PopularActivitiesChart from './components/PopularActivitiesChart';
import EngagementDistribution from './components/EngagementDistribution';
import AIInsightsSummary from './components/AIInsightsSummary';
import FilterPanel from './components/FilterPanel';
import StaffPerformanceChart from './components/StaffPerformanceChart';

const ReportsDashboard = () => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [dateRange, setDateRange] = useState('last30days');
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Mock data for metrics
  const metricsData = [
    {
      title: "Average Attendance",
      value: "87.3%",
      change: "+5.2%",
      changeType: "positive",
      icon: "Users",
      description: "Compared to last month"
    },
    {
      title: "Engagement Score",
      value: "4.2/5.0",
      change: "+0.3",
      changeType: "positive",
      icon: "Heart",
      description: "Overall resident satisfaction"
    },
    {
      title: "Activities Completed",
      value: "156",
      change: "+12",
      changeType: "positive",
      icon: "Calendar",
      description: "This month"
    },
    {
      title: "Staff Efficiency",
      value: "92.1%",
      change: "-2.1%",
      changeType: "negative",
      icon: "TrendingUp",
      description: "Activity completion rate"
    }
  ];

  // Mock data for participation trends
  const participationData = [
    { period: "Week 1", attendance: 85, engagement: 78 },
    { period: "Week 2", attendance: 89, engagement: 82 },
    { period: "Week 3", attendance: 87, engagement: 85 },
    { period: "Week 4", attendance: 91, engagement: 88 },
    { period: "Week 5", attendance: 88, engagement: 84 },
    { period: "Week 6", attendance: 93, engagement: 90 },
    { period: "Week 7", attendance: 87, engagement: 86 },
    { period: "Week 8", attendance: 89, engagement: 89 }
  ];

  // Mock data for popular activities
  const popularActivitiesData = [
    { name: "Morning Exercise", participants: 45, sessions: 28 },
    { name: "Art Therapy", participants: 38, sessions: 24 },
    { name: "Music Hour", participants: 42, sessions: 26 },
    { name: "Garden Club", participants: 32, sessions: 20 },
    { name: "Book Reading", participants: 28, sessions: 18 },
    { name: "Bingo Night", participants: 48, sessions: 12 }
  ];

  // Mock data for engagement distribution
  const engagementData = [
    { name: "High", value: 42 },
    { name: "Medium", value: 28 },
    { name: "Low", value: 15 }
  ];

  // Mock data for staff performance
  const staffPerformanceData = [
    { name: "Sarah Johnson", activitiesLed: 24, avgEngagement: 4.5 },
    { name: "Michael Chen", activitiesLed: 18, avgEngagement: 4.2 },
    { name: "Emily Davis", activitiesLed: 22, avgEngagement: 4.3 },
    { name: "Robert Wilson", activitiesLed: 16, avgEngagement: 4.0 },
    { name: "Lisa Anderson", activitiesLed: 20, avgEngagement: 4.4 }
  ];

  // Mock AI insights data
  const aiInsights = [
    {
      type: "trend",
      title: "Increasing Engagement in Physical Activities",
      description: "Physical activities show a 15% increase in participation over the last month. Residents are responding well to the new morning exercise program.",
      action: "Consider expanding physical activity offerings during peak engagement hours (9-11 AM)."
    },
    {
      type: "warning",
      title: "Declining Participation in Evening Activities",
      description: "Evening activities (after 6 PM) show a 12% decrease in attendance. This may be related to resident fatigue or scheduling conflicts with dinner.",
      action: "Review evening activity timing and consider moving some sessions to afternoon slots."
    },
    {
      type: "recommendation",
      title: "Personalized Activity Suggestions",
      description: "Based on individual resident profiles, we recommend introducing more cognitive activities for residents with dementia and social activities for those showing signs of isolation.",
      action: "Implement targeted activity programs for specific resident groups."
    },
    {
      type: "success",
      title: "High Staff Performance",
      description: "Staff members are maintaining excellent engagement scores with an average of 4.3/5.0. The training program implemented last quarter is showing positive results.",
      action: "Continue current staff development initiatives and consider peer mentoring programs."
    }
  ];

  const handleExportPDF = () => {
    console.log('Exporting PDF report...');
    // Mock PDF export functionality
    alert('PDF report generation initiated. You will receive an email when ready.');
  };

  const handleExportCSV = () => {
    console.log('Exporting CSV data...');
    // Mock CSV export functionality
    alert('CSV data export completed. Download will begin shortly.');
  };

  const handleGenerateReport = () => {
    console.log('Generating custom report...');
    // Mock report generation functionality
    alert('Custom report generation started. This may take a few minutes.');
  };

  return (
    <>
      <Helmet>
        <title>Reports Dashboard - CareHome Activities Planner</title>
        <meta name="description" content="Comprehensive analytics and insights for care home activity management with AI-powered recommendations and detailed reporting." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-semibold text-foreground mb-2">
                Reports Dashboard
              </h1>
              <p className="text-muted-foreground">
                Comprehensive analytics and insights for activity management and resident engagement
              </p>
            </div>

            {/* Filter Panel */}
            <FilterPanel
              timeRange={timeRange}
              setTimeRange={setTimeRange}
              dateRange={dateRange}
              setDateRange={setDateRange}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              onExportPDF={handleExportPDF}
              onExportCSV={handleExportCSV}
              onGenerateReport={handleGenerateReport}
            />

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {metricsData?.map((metric, index) => (
                <MetricCard
                  key={index}
                  title={metric?.title}
                  value={metric?.value}
                  change={metric?.change}
                  changeType={metric?.changeType}
                  icon={metric?.icon}
                  description={metric?.description}
                />
              ))}
            </div>

            {/* Main Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="lg:col-span-2">
                <ParticipationChart data={participationData} timeRange={timeRange} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <PopularActivitiesChart data={popularActivitiesData} />
              <EngagementDistribution data={engagementData} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <StaffPerformanceChart data={staffPerformanceData} />
              <AIInsightsSummary insights={aiInsights} />
            </div>

            {/* Additional Analytics Section */}
            <div className="bg-card border border-border rounded-lg p-6 clinical-shadow">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Historical Data Analysis
                </h3>
                <p className="text-sm text-muted-foreground">
                  Long-term trends and patterns in resident engagement and activity participation
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-semibold text-foreground mb-2">6 Months</div>
                  <div className="text-sm text-muted-foreground mb-1">Data Retention</div>
                  <div className="text-xs text-success">✓ Compliance Ready</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-semibold text-foreground mb-2">2,340</div>
                  <div className="text-sm text-muted-foreground mb-1">Total Activities</div>
                  <div className="text-xs text-primary">Since January {new Date()?.getFullYear()}</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-semibold text-foreground mb-2">98.5%</div>
                  <div className="text-sm text-muted-foreground mb-1">Data Accuracy</div>
                  <div className="text-xs text-success">✓ Verified</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default ReportsDashboard;