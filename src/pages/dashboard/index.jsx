import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import MetricsCard from './components/MetricsCard';
import ActivityTimeline from './components/ActivityTimeline';
import AIRecommendations from './components/AIRecommendations';
import EngagementChart from './components/EngagementChart';
import QuickActions from './components/QuickActions';
import NotificationPanel from './components/NotificationPanel';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mock data for dashboard
  const metricsData = [
    {
      title: "Total Residents",
      value: "142",
      subtitle: "Active residents",
      icon: "Users",
      color: "primary",
      trend: "up",
      trendValue: "+3 this month"
    },
    {
      title: "Today\'s Attendance",
      value: "89%",
      subtitle: "126 of 142 residents",
      icon: "UserCheck",
      color: "success",
      trend: "up",
      trendValue: "+5% vs yesterday"
    },
    {
      title: "Engagement Score",
      value: "92%",
      subtitle: "Weekly average",
      icon: "Heart",
      color: "warning",
      trend: "up",
      trendValue: "+2% this week"
    },
    {
      title: "Active Staff",
      value: "28",
      subtitle: "On duty today",
      icon: "Shield",
      color: "primary",
      trend: "neutral",
      trendValue: "Full capacity"
    }
  ];

  const todaysActivities = [
    {
      id: 1,
      name: "Morning Exercise",
      description: "Light stretching and mobility exercises for all residents",
      startTime: "09:00",
      endTime: "10:00",
      location: "Main Hall",
      status: "completed",
      assignedResidents: 45,
      staffAssigned: "Sarah Johnson"
    },
    {
      id: 2,
      name: "Art & Crafts Session",
      description: "Watercolor painting workshop with seasonal themes",
      startTime: "10:30",
      endTime: "12:00",
      location: "Activity Room A",
      status: "in-progress",
      assignedResidents: 22,
      staffAssigned: "Michael Chen"
    },
    {
      id: 3,
      name: "Music Therapy",
      description: "Interactive music session with live piano accompaniment",
      startTime: "14:00",
      endTime: "15:30",
      location: "Music Room",
      status: "upcoming",
      assignedResidents: 35,
      staffAssigned: "Emma Rodriguez"
    },
    {
      id: 4,
      name: "Garden Walk",
      description: "Outdoor activity in the facility garden with nature observation",
      startTime: "16:00",
      endTime: "17:00",
      location: "Garden Area",
      status: "upcoming",
      assignedResidents: 18,
      staffAssigned: "David Thompson"
    }
  ];

  const aiRecommendations = [
    {
      id: 1,
      type: "engagement",
      title: "Increase Social Activities",
      description: "Residents show 15% higher engagement in group activities vs individual ones",
      priority: "high",
      confidence: 87,
      affectedResidents: 23,
      insights: "Group activities like bingo and storytelling sessions have consistently higher participation rates"
    },
    {
      id: 2,
      type: "schedule",
      title: "Optimize Morning Schedule",
      description: "Consider moving physical activities to 10:30 AM for better attendance",
      priority: "medium",
      confidence: 73,
      affectedResidents: 45,
      insights: "Attendance drops by 12% for activities scheduled before 10:00 AM"
    },
    {
      id: 3,
      type: "resident",
      title: "Focus on Low-Engagement Residents",
      description: "8 residents have shown declining participation over the past 2 weeks",
      priority: "high",
      confidence: 91,
      affectedResidents: 8,
      insights: "Personalized one-on-one activities may help re-engage these residents"
    }
  ];

  const engagementData = [
    { name: 'Mon', engagement: 85, attendance: 92 },
    { name: 'Tue', engagement: 78, attendance: 88 },
    { name: 'Wed', engagement: 92, attendance: 95 },
    { name: 'Thu', engagement: 88, attendance: 91 },
    { name: 'Fri', engagement: 95, attendance: 97 },
    { name: 'Sat', engagement: 82, attendance: 85 },
    { name: 'Sun', engagement: 79, attendance: 83 }
  ];

  const notifications = [
    {
      id: 1,
      type: "urgent",
      title: "Staff Meeting Reminder",
      message: "Weekly care team meeting starts in 30 minutes in Conference Room B",
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      read: false
    },
    {
      id: 2,
      type: "reminder",
      title: "Medication Schedule",
      message: "Afternoon medication round due for residents in Wing A",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      read: false
    },
    {
      id: 3,
      type: "info",
      title: "New Resident Admission",
      message: "Margaret Thompson (Room 204) will be joining us tomorrow morning",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true
    },
    {
      id: 4,
      type: "success",
      title: "Activity Completed",
      message: "Morning Exercise session completed successfully with 100% attendance",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      read: true
    }
  ];

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Event handlers
  const handleMarkAttendance = (activityId) => {
    console.log('Marking attendance for activity:', activityId);
    // Navigate to attendance marking interface
    navigate('/activity-details', { state: { activityId, action: 'attendance' } });
  };

  const handleViewActivityDetails = (activityId) => {
    navigate('/activity-details', { state: { activityId } });
  };

  const handleApplyRecommendation = (recommendationId) => {
    console.log('Applying recommendation:', recommendationId);
    // Implementation for applying AI recommendations
  };

  const handleDismissRecommendation = (recommendationId) => {
    console.log('Dismissing recommendation:', recommendationId);
    // Implementation for dismissing recommendations
  };

  const handleEmergencyAccess = () => {
    console.log('Accessing emergency information');
    // Implementation for emergency access
  };

  const handleQuickAttendance = () => {
    console.log('Quick attendance marking');
    // Implementation for quick attendance
  };

  const handleAddActivity = () => {
    navigate('/activity-calendar', { state: { action: 'add' } });
  };

  const handleMarkNotificationAsRead = (notificationId) => {
    console.log('Marking notification as read:', notificationId);
    // Implementation for marking notification as read
  };

  const handleMarkAllNotificationsAsRead = () => {
    console.log('Marking all notifications as read');
    // Implementation for marking all notifications as read
  };

  const handleDismissNotification = (notificationId) => {
    console.log('Dismissing notification:', notificationId);
    // Implementation for dismissing notification
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-foreground mb-2">
                  Good {currentTime?.getHours() < 12 ? 'Morning' : currentTime?.getHours() < 17 ? 'Afternoon' : 'Evening'}!
                </h1>
                <p className="text-muted-foreground">
                  Welcome back to CareHome Activities Planner. Here's what's happening today.
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-medium text-foreground">
                  {currentTime?.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {currentTime?.toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit',
                    hour12: true 
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                subtitle={metric?.subtitle}
                icon={metric?.icon}
                color={metric?.color}
                trend={metric?.trend}
                trendValue={metric?.trendValue}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Activities Timeline */}
            <div className="lg:col-span-2">
              <ActivityTimeline
                activities={todaysActivities}
                onMarkAttendance={handleMarkAttendance}
                onViewDetails={handleViewActivityDetails}
              />
            </div>

            {/* Right Column - AI Recommendations */}
            <div>
              <AIRecommendations
                recommendations={aiRecommendations}
                onApplyRecommendation={handleApplyRecommendation}
                onDismiss={handleDismissRecommendation}
              />
            </div>
          </div>

          {/* Secondary Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Engagement Chart */}
            <EngagementChart
              data={engagementData}
              type="line"
              title="Weekly Engagement Trends"
              timeframe="week"
            />

            {/* Quick Actions */}
            <QuickActions
              onEmergencyAccess={handleEmergencyAccess}
              onQuickAttendance={handleQuickAttendance}
              onAddActivity={handleAddActivity}
            />
          </div>

          {/* Notifications Panel */}
          <div className="mb-8">
            <NotificationPanel
              notifications={notifications}
              onMarkAsRead={handleMarkNotificationAsRead}
              onMarkAllAsRead={handleMarkAllNotificationsAsRead}
              onDismiss={handleDismissNotification}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;