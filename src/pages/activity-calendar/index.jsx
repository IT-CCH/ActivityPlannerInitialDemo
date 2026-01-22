import React, { useState, useCallback, useMemo } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import Header from '../../components/ui/Header';
import CalendarHeader from './components/CalendarHeader';
import ActivitySidebar from './components/ActivitySidebar';
import ActivityModal from './components/ActivityModal';
import CalendarFilters from './components/CalendarFilters';
import ConflictAlert from './components/ConflictAlert';
import QuickAssignModal from './components/QuickAssignModal';

const localizer = momentLocalizer(moment);

const ActivityCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showQuickAssignModal, setShowQuickAssignModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [conflicts, setConflicts] = useState([]);
  const [showConflicts, setShowConflicts] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    activityType: '',
    staff: '',
    resident: ''
  });

  // Mock data
  const mockActivities = [
    {
      id: 1,
      title: "Morning Exercise",
      description: "Light stretching and movement exercises for all mobility levels",
      type: "Physical",
      start: new Date(2025, 8, 5, 9, 0),
      end: new Date(2025, 8, 5, 10, 0),
      duration: 60,
      location: "Main Activity Room",
      staff: "Sarah Johnson",
      assignedResidents: 12,
      maxParticipants: 15,
      requirements: "Yoga mats, chairs for seated exercises",
      notes: "Focus on gentle movements"
    },
    {
      id: 2,
      title: "Art Therapy Session",
      description: "Creative expression through painting and drawing",
      type: "Creative",
      start: new Date(2025, 8, 5, 14, 0),
      end: new Date(2025, 8, 5, 15, 30),
      duration: 90,
      location: "Art Studio",
      staff: "Michael Chen",
      assignedResidents: 8,
      maxParticipants: 10,
      requirements: "Art supplies, aprons, easels",
      notes: "Watercolor focus this week"
    },
    {
      id: 3,
      title: "Music Therapy",
      description: "Interactive music session with singing and instruments",
      type: "Therapeutic",
      start: new Date(2025, 8, 6, 10, 30),
      end: new Date(2025, 8, 6, 11, 30),
      duration: 60,
      location: "Music Room",
      staff: "Emma Davis",
      assignedResidents: 15,
      maxParticipants: 20,
      requirements: "Piano, percussion instruments, song sheets",
      notes: "Focus on familiar songs from the 1950s-60s"
    },
    {
      id: 4,
      title: "Garden Club",
      description: "Outdoor gardening and plant care activities",
      type: "Physical",
      start: new Date(2025, 8, 7, 15, 0),
      end: new Date(2025, 8, 7, 16, 0),
      duration: 60,
      location: "Garden Area",
      staff: "Robert Wilson",
      assignedResidents: 6,
      maxParticipants: 8,
      requirements: "Gardening tools, gloves, watering cans",
      notes: "Weather dependent - indoor alternative available"
    },
    {
      id: 5,
      title: "Book Club Discussion",
      description: "Weekly discussion of current book selection",
      type: "Mental",
      start: new Date(2025, 8, 8, 11, 0),
      end: new Date(2025, 8, 8, 12, 0),
      duration: 60,
      location: "Library",
      staff: "Linda Thompson",
      assignedResidents: 10,
      maxParticipants: 12,
      requirements: "Books, reading glasses, comfortable seating",
      notes: "Currently reading \'The Thursday Murder Club'"
    }
  ];

  const mockResidents = [
    {
      id: 1,
      name: "Margaret Smith",
      age: 78,
      room: "101A",
      mobilityLevel: "High",
      interests: ["reading", "music", "gardening"],
      healthConditions: ["Mild arthritis"],
      lastEngagement: "High"
    },
    {
      id: 2,
      name: "Robert Johnson",
      age: 82,
      room: "102B",
      mobilityLevel: "Medium",
      interests: ["art", "history", "chess"],
      healthConditions: ["Diabetes", "Hearing impairment"],
      lastEngagement: "Medium"
    },
    {
      id: 3,
      name: "Dorothy Williams",
      age: 75,
      room: "103A",
      mobilityLevel: "High",
      interests: ["cooking", "music", "socializing"],
      healthConditions: [],
      lastEngagement: "High"
    },
    {
      id: 4,
      name: "James Brown",
      age: 85,
      room: "104C",
      mobilityLevel: "Low",
      interests: ["television", "music", "visitors"],
      healthConditions: ["Mobility issues", "Memory concerns"],
      lastEngagement: "Low"
    },
    {
      id: 5,
      name: "Helen Davis",
      age: 79,
      room: "105A",
      mobilityLevel: "Medium",
      interests: ["knitting", "reading", "puzzles"],
      healthConditions: ["Vision impairment"],
      lastEngagement: "Medium"
    }
  ];

  const mockStaff = [
    { id: 1, name: "Sarah Johnson", role: "Activity Coordinator" },
    { id: 2, name: "Michael Chen", role: "Art Therapist" },
    { id: 3, name: "Emma Davis", role: "Music Therapist" },
    { id: 4, name: "Robert Wilson", role: "Recreation Assistant" },
    { id: 5, name: "Linda Thompson", role: "Program Director" }
  ];

  const mockUpcomingDeadlines = [
    {
      id: 1,
      title: "Monthly Activity Report",
      dueDate: "September 15, 2025",
      daysLeft: 11
    },
    {
      id: 2,
      title: "Staff Training Session",
      dueDate: "September 20, 2025",
      daysLeft: 16
    }
  ];

  const activityTypes = ["Physical", "Mental", "Social", "Creative", "Therapeutic", "Educational", "Entertainment"];

  // Filter activities based on current filters
  const filteredActivities = useMemo(() => {
    return mockActivities?.filter(activity => {
      const matchesSearch = !filters?.search || 
        activity?.title?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        activity?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      
      const matchesType = !filters?.activityType || activity?.type === filters?.activityType;
      const matchesStaff = !filters?.staff || activity?.staff?.includes(filters?.staff);
      
      return matchesSearch && matchesType && matchesStaff;
    });
  }, [filters]);

  // Get today's activities
  const todaysActivities = useMemo(() => {
    const today = new Date();
    return mockActivities?.filter(activity => {
      const activityDate = new Date(activity.start);
      return activityDate?.toDateString() === today?.toDateString();
    });
  }, []);

  const handleNavigate = useCallback((action) => {
    const newDate = new Date(currentDate);
    
    switch (action) {
      case 'PREV':
        if (view === 'month') {
          newDate?.setMonth(newDate?.getMonth() - 1);
        } else if (view === 'week') {
          newDate?.setDate(newDate?.getDate() - 7);
        } else {
          newDate?.setDate(newDate?.getDate() - 1);
        }
        break;
      case 'NEXT':
        if (view === 'month') {
          newDate?.setMonth(newDate?.getMonth() + 1);
        } else if (view === 'week') {
          newDate?.setDate(newDate?.getDate() + 7);
        } else {
          newDate?.setDate(newDate?.getDate() + 1);
        }
        break;
      case 'TODAY':
        setCurrentDate(new Date());
        return;
      default:
        setCurrentDate(action);
        return;
    }
    
    setCurrentDate(newDate);
  }, [currentDate, view]);

  const handleSelectEvent = useCallback((event) => {
    setSelectedEvent(event);
    setShowActivityModal(true);
  }, []);

  const handleSelectSlot = useCallback(({ start }) => {
    setSelectedDate(start);
    setSelectedEvent(null);
    setShowActivityModal(true);
  }, []);

  const handleSaveActivity = useCallback((activityData) => {
    // In a real app, this would save to backend
    console.log('Saving activity:', activityData);
    
    // Check for conflicts
    const newConflicts = [
      {
        activity: activityData?.title,
        conflictsWith: "Staff Meeting",
        reason: "Same staff member assigned"
      }
    ];
    
    if (newConflicts?.length > 0) {
      setConflicts(newConflicts);
      setShowConflicts(true);
    }
    
    setShowActivityModal(false);
    setSelectedEvent(null);
    setSelectedDate(null);
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      search: '',
      activityType: '',
      staff: '',
      resident: ''
    });
  }, []);

  const handleQuickAssign = useCallback((residentIds) => {
    console.log('Quick assigning residents:', residentIds);
    // In a real app, this would update the backend
  }, []);

  const eventStyleGetter = useCallback((event) => {
    const colors = {
      'Physical': { backgroundColor: '#3B82F6', borderColor: '#2563EB' },
      'Mental': { backgroundColor: '#8B5CF6', borderColor: '#7C3AED' },
      'Social': { backgroundColor: '#10B981', borderColor: '#059669' },
      'Creative': { backgroundColor: '#F59E0B', borderColor: '#D97706' },
      'Therapeutic': { backgroundColor: '#EF4444', borderColor: '#DC2626' },
      'Educational': { backgroundColor: '#6366F1', borderColor: '#4F46E5' },
      'Entertainment': { backgroundColor: '#EC4899', borderColor: '#DB2777' }
    };

    const style = colors?.[event?.type] || { backgroundColor: '#64748B', borderColor: '#475569' };
    
    return {
      style: {
        ...style,
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '12px',
        padding: '2px 4px'
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Calendar Header */}
          <CalendarHeader
            currentDate={currentDate}
            view={view}
            onViewChange={setView}
            onNavigate={handleNavigate}
            onTodayClick={() => handleNavigate('TODAY')}
            onAddActivity={() => {
              setSelectedEvent(null);
              setSelectedDate(new Date());
              setShowActivityModal(true);
            }}
          />

          {/* Filters */}
          <CalendarFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            activityTypes={activityTypes}
            staff={mockStaff}
            residents={mockResidents}
          />

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Calendar */}
            <div className="flex-1">
              <div className="bg-card border border-border rounded-lg clinical-shadow overflow-hidden">
                <div className="h-[600px] p-4">
                  <Calendar
                    localizer={localizer}
                    events={filteredActivities}
                    startAccessor="start"
                    endAccessor="end"
                    titleAccessor="title"
                    view={view}
                    onView={setView}
                    date={currentDate}
                    onNavigate={handleNavigate}
                    onSelectEvent={handleSelectEvent}
                    onSelectSlot={handleSelectSlot}
                    selectable
                    eventPropGetter={eventStyleGetter}
                    views={['month', 'week', 'day']}
                    step={30}
                    showMultiDayTimes
                    components={{
                      toolbar: () => null // Hide default toolbar since we have custom header
                    }}
                    formats={{
                      timeGutterFormat: 'h:mm A',
                      eventTimeRangeFormat: ({ start, end }) => 
                        `${moment(start)?.format('h:mm A')} - ${moment(end)?.format('h:mm A')}`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <ActivitySidebar
              todaysActivities={todaysActivities}
              upcomingDeadlines={mockUpcomingDeadlines}
              onActivityClick={handleSelectEvent}
              onQuickAssign={() => setShowQuickAssignModal(true)}
            />
          </div>
        </div>
      </main>
      {/* Activity Modal */}
      <ActivityModal
        isOpen={showActivityModal}
        onClose={() => {
          setShowActivityModal(false);
          setSelectedEvent(null);
          setSelectedDate(null);
        }}
        onSave={handleSaveActivity}
        activity={selectedEvent}
        selectedDate={selectedDate}
        residents={mockResidents}
        staff={mockStaff}
      />
      {/* Quick Assign Modal */}
      <QuickAssignModal
        isOpen={showQuickAssignModal}
        onClose={() => setShowQuickAssignModal(false)}
        onAssign={handleQuickAssign}
        residents={mockResidents}
        selectedActivity={selectedEvent}
      />
      {/* Conflict Alert */}
      <ConflictAlert
        conflicts={conflicts}
        isVisible={showConflicts}
        onResolve={() => {
          console.log('Resolving conflicts...');
          setShowConflicts(false);
        }}
        onDismiss={() => setShowConflicts(false)}
      />
    </div>
  );
};

export default ActivityCalendar;