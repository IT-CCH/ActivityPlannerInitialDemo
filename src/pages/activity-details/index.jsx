import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ActivityHeader from './components/ActivityHeader';
import ParticipantsList from './components/ParticipantsList';
import AttendanceTracker from './components/AttendanceTracker';
import EngagementHistory from './components/EngagementHistory';

const ActivityDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('details');
  const [activity, setActivity] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [allResidents, setAllResidents] = useState([]);
  const [attendance, setAttendance] = useState({});

  // Mock data
  const mockActivity = {
    id: 1,
    name: "Morning Exercise & Stretching",
    description: `A gentle morning exercise session designed to improve flexibility, balance, and overall well-being for our residents.\n\nThis activity includes light stretching exercises, chair-based movements, and breathing techniques suitable for all mobility levels. The session promotes social interaction while maintaining physical health and mental wellness.`,
    duration: 45,
    scheduledTime: "09:00 AM",
    date: "January 4, 2025",
    requirements: "Comfortable clothing, water bottle, chair for support",
    status: "scheduled",
    location: "Main Activity Room",
    instructor: "Sarah Johnson, Physical Therapist"
  };

  const mockResidents = [
    {
      id: 1,
      name: "Margaret Thompson",
      age: 78,
      mobilityLevel: "high",
      healthConditions: ["Arthritis"],
      interests: ["Exercise", "Music", "Reading"],
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      id: 2,
      name: "Robert Johnson",
      age: 82,
      mobilityLevel: "medium",
      healthConditions: ["Diabetes", "Hypertension"],
      interests: ["Exercise", "Games", "Television"],
      avatar: "https://randomuser.me/api/portraits/men/72.jpg"
    },
    {
      id: 3,
      name: "Dorothy Williams",
      age: 75,
      mobilityLevel: "high",
      healthConditions: [],
      interests: ["Exercise", "Crafts", "Socializing"],
      avatar: "https://randomuser.me/api/portraits/women/75.jpg"
    },
    {
      id: 4,
      name: "James Brown",
      age: 80,
      mobilityLevel: "low",
      healthConditions: ["Mobility Issues", "Heart Condition"],
      interests: ["Music", "Television", "Reading"],
      avatar: "https://randomuser.me/api/portraits/men/65.jpg"
    },
    {
      id: 5,
      name: "Helen Davis",
      age: 77,
      mobilityLevel: "medium",
      healthConditions: ["Osteoporosis"],
      interests: ["Exercise", "Gardening", "Cooking"],
      avatar: "https://randomuser.me/api/portraits/women/70.jpg"
    },
    {
      id: 6,
      name: "William Miller",
      age: 84,
      mobilityLevel: "high",
      healthConditions: ["Mild Cognitive Impairment"],
      interests: ["Exercise", "History", "Walking"],
      avatar: "https://randomuser.me/api/portraits/men/68.jpg"
    },
    {
      id: 7,
      name: "Betty Wilson",
      age: 79,
      mobilityLevel: "medium",
      healthConditions: ["Arthritis", "Vision Impairment"],
      interests: ["Music", "Exercise", "Socializing"],
      avatar: "https://randomuser.me/api/portraits/women/73.jpg"
    },
    {
      id: 8,
      name: "Charles Moore",
      age: 81,
      mobilityLevel: "low",
      healthConditions: ["Wheelchair User", "Diabetes"],
      interests: ["Reading", "Television", "Board Games"],
      avatar: "https://randomuser.me/api/portraits/men/70.jpg"
    }
  ];

  const mockParticipants = [
    mockResidents?.[0], // Margaret Thompson
    mockResidents?.[1], // Robert Johnson
    mockResidents?.[2], // Dorothy Williams
    mockResidents?.[4], // Helen Davis
    mockResidents?.[5], // William Miller
    mockResidents?.[6]  // Betty Wilson
  ];

  useEffect(() => {
    // Initialize data
    setActivity(mockActivity);
    setAllResidents(mockResidents);
    setParticipants(mockParticipants);
    
    // Initialize attendance with some mock data
    const initialAttendance = {
      1: { status: 'present', engagement: 'high', notes: 'Very enthusiastic, completed all exercises', timestamp: new Date()?.toISOString() },
      2: { status: 'present', engagement: 'medium', notes: 'Participated well, needed some assistance', timestamp: new Date()?.toISOString() },
      3: { status: 'present', engagement: 'high', notes: 'Excellent participation, helped others', timestamp: new Date()?.toISOString() }
    };
    setAttendance(initialAttendance);
  }, []);

  const tabs = [
    { id: 'details', label: 'Activity Details', icon: 'Info' },
    { id: 'participants', label: 'Participants', icon: 'Users' },
    { id: 'attendance', label: 'Attendance', icon: 'CheckSquare' },
    { id: 'history', label: 'Engagement History', icon: 'BarChart3' }
  ];

  const handleUpdateActivity = (updatedData) => {
    setActivity({ ...activity, ...updatedData });
  };

  const handleDuplicateActivity = () => {
    // Navigate to activity calendar with duplication data
    navigate('/activity-calendar', { 
      state: { 
        duplicateActivity: activity,
        message: 'Activity duplicated successfully. You can now modify the details and schedule.'
      }
    });
  };

  const handleUpdateParticipants = (selectedResidentIds) => {
    const selectedParticipants = allResidents?.filter(resident => 
      selectedResidentIds?.includes(resident?.id)
    );
    setParticipants(selectedParticipants);
  };

  const handleUpdateAttendance = (participantId, attendanceData) => {
    setAttendance(prev => ({
      ...prev,
      [participantId]: attendanceData
    }));
  };

  const handleBackToCalendar = () => {
    navigate('/activity-calendar');
  };

  if (!activity) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 px-6">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Icon name="Loader2" size={32} className="animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Loading activity details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Back Navigation */}
          <div className="mb-6">
            <Button
              variant="ghost"
              size="sm"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={handleBackToCalendar}
              className="text-muted-foreground hover:text-foreground"
            >
              Back to Calendar
            </Button>
          </div>

          {/* Activity Header */}
          <div className="mb-8">
            <ActivityHeader
              activity={activity}
              onUpdate={handleUpdateActivity}
              onDuplicate={handleDuplicateActivity}
            />
          </div>

          {/* Tabs Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-clinical ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'details' && (
              <div className="bg-card rounded-lg border border-border clinical-shadow p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-foreground mb-4">Activity Information</h3>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Icon name="Clock" size={20} color="var(--color-primary)" />
                          <div>
                            <p className="text-sm font-medium text-foreground">Duration</p>
                            <p className="text-sm text-muted-foreground">{activity?.duration} minutes</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Icon name="MapPin" size={20} color="var(--color-primary)" />
                          <div>
                            <p className="text-sm font-medium text-foreground">Location</p>
                            <p className="text-sm text-muted-foreground">{activity?.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Icon name="User" size={20} color="var(--color-primary)" />
                          <div>
                            <p className="text-sm font-medium text-foreground">Instructor</p>
                            <p className="text-sm text-muted-foreground">{activity?.instructor}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-foreground mb-4">Requirements</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {activity?.requirements}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-foreground mb-4">Current Participants</h3>
                      <div className="space-y-2">
                        {participants?.slice(0, 4)?.map((participant) => (
                          <div key={participant?.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <Icon name="User" size={16} color="var(--color-primary)" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-foreground">{participant?.name}</p>
                              <p className="text-xs text-muted-foreground">Age {participant?.age}</p>
                            </div>
                          </div>
                        ))}
                        {participants?.length > 4 && (
                          <div className="text-center py-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setActiveTab('participants')}
                            >
                              View all {participants?.length} participants
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-foreground mb-4">Quick Actions</h3>
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          fullWidth
                          iconName="Users"
                          iconPosition="left"
                          onClick={() => setActiveTab('participants')}
                        >
                          Manage Participants
                        </Button>
                        <Button
                          variant="outline"
                          fullWidth
                          iconName="CheckSquare"
                          iconPosition="left"
                          onClick={() => setActiveTab('attendance')}
                        >
                          Mark Attendance
                        </Button>
                        <Button
                          variant="outline"
                          fullWidth
                          iconName="BarChart3"
                          iconPosition="left"
                          onClick={() => setActiveTab('history')}
                        >
                          View Engagement History
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'participants' && (
              <div className="bg-card rounded-lg border border-border clinical-shadow p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-foreground mb-2">Manage Participants</h3>
                  <p className="text-sm text-muted-foreground">
                    Select residents to participate in this activity. You can filter by mobility level and search by name.
                  </p>
                </div>
                <ParticipantsList
                  participants={participants}
                  allResidents={allResidents}
                  onUpdateParticipants={handleUpdateParticipants}
                />
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="bg-card rounded-lg border border-border clinical-shadow p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-foreground mb-2">Attendance Tracking</h3>
                  <p className="text-sm text-muted-foreground">
                    Mark attendance and rate engagement levels for each participant. Add notes for detailed observations.
                  </p>
                </div>
                <AttendanceTracker
                  participants={participants}
                  attendance={attendance}
                  onUpdateAttendance={handleUpdateAttendance}
                />
              </div>
            )}

            {activeTab === 'history' && (
              <div className="bg-card rounded-lg border border-border clinical-shadow p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-foreground mb-2">Engagement History</h3>
                  <p className="text-sm text-muted-foreground">
                    Analyze engagement trends, participation patterns, and individual resident performance over time.
                  </p>
                </div>
                <EngagementHistory activityId={activity?.id} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityDetails;