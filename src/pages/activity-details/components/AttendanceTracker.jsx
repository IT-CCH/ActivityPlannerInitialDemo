import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const AttendanceTracker = ({ participants, attendance, onUpdateAttendance }) => {
  const [notes, setNotes] = useState({});

  const engagementOptions = [
    { value: '', label: 'Not Rated' },
    { value: 'high', label: 'High Engagement' },
    { value: 'medium', label: 'Medium Engagement' },
    { value: 'low', label: 'Low Engagement' }
  ];

  const getEngagementColor = (level) => {
    switch (level) {
      case 'high': return 'text-success bg-success/10 border-success/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getAttendanceIcon = (status) => {
    switch (status) {
      case 'present': return { name: 'CheckCircle', color: 'var(--color-success)' };
      case 'absent': return { name: 'XCircle', color: 'var(--color-error)' };
      default: return { name: 'Clock', color: 'var(--color-warning)' };
    }
  };

  const handleAttendanceToggle = (participantId) => {
    const currentStatus = attendance?.[participantId]?.status || 'pending';
    const newStatus = currentStatus === 'present' ? 'absent' : 'present';
    
    onUpdateAttendance(participantId, {
      ...attendance?.[participantId],
      status: newStatus,
      timestamp: new Date()?.toISOString()
    });
  };

  const handleEngagementChange = (participantId, engagement) => {
    onUpdateAttendance(participantId, {
      ...attendance?.[participantId],
      engagement,
      timestamp: new Date()?.toISOString()
    });
  };

  const handleNotesChange = (participantId, note) => {
    setNotes({ ...notes, [participantId]: note });
  };

  const handleSaveNotes = (participantId) => {
    onUpdateAttendance(participantId, {
      ...attendance?.[participantId],
      notes: notes?.[participantId] || '',
      timestamp: new Date()?.toISOString()
    });
  };

  const getParticipationHistory = (participantId) => {
    // Mock historical data
    const history = [
      { date: '2025-01-02', engagement: 'high', activity: 'Morning Exercise' },
      { date: '2025-01-01', engagement: 'medium', activity: 'Art Therapy' },
      { date: '2024-12-30', engagement: 'high', activity: 'Music Session' }
    ];
    return history;
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={20} color="var(--color-primary)" />
            <span className="text-sm font-medium text-muted-foreground">Total Participants</span>
          </div>
          <p className="text-2xl font-semibold text-foreground mt-1">{participants?.length}</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            <span className="text-sm font-medium text-muted-foreground">Present</span>
          </div>
          <p className="text-2xl font-semibold text-success mt-1">
            {Object.values(attendance)?.filter(a => a?.status === 'present')?.length}
          </p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="XCircle" size={20} color="var(--color-error)" />
            <span className="text-sm font-medium text-muted-foreground">Absent</span>
          </div>
          <p className="text-2xl font-semibold text-error mt-1">
            {Object.values(attendance)?.filter(a => a?.status === 'absent')?.length}
          </p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={20} color="var(--color-warning)" />
            <span className="text-sm font-medium text-muted-foreground">Pending</span>
          </div>
          <p className="text-2xl font-semibold text-warning mt-1">
            {participants?.length - Object.values(attendance)?.filter(a => a?.status)?.length}
          </p>
        </div>
      </div>
      {/* Attendance List */}
      <div className="space-y-4">
        {participants?.map((participant) => {
          const attendanceData = attendance?.[participant?.id] || {};
          const icon = getAttendanceIcon(attendanceData?.status);
          const history = getParticipationHistory(participant?.id);
          
          return (
            <div key={participant?.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="User" size={24} color="var(--color-primary)" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-medium text-foreground">{participant?.name}</h4>
                      <p className="text-sm text-muted-foreground">Age {participant?.age} • {participant?.mobilityLevel} mobility</p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Button
                        variant={attendanceData?.status === 'present' ? 'default' : 'outline'}
                        size="sm"
                        iconName={icon?.name}
                        iconPosition="left"
                        onClick={() => handleAttendanceToggle(participant?.id)}
                      >
                        {attendanceData?.status === 'present' ? 'Present' : 
                         attendanceData?.status === 'absent' ? 'Absent' : 'Mark Attendance'}
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">
                          Engagement Level
                        </label>
                        <Select
                          options={engagementOptions}
                          value={attendanceData?.engagement || ''}
                          onChange={(value) => handleEngagementChange(participant?.id, value)}
                          placeholder="Select engagement level"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">
                          Notes
                        </label>
                        <div className="space-y-2">
                          <textarea
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                            rows={3}
                            placeholder="Add observations or notes..."
                            value={notes?.[participant?.id] || attendanceData?.notes || ''}
                            onChange={(e) => handleNotesChange(participant?.id, e?.target?.value)}
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSaveNotes(participant?.id)}
                            disabled={!notes?.[participant?.id] || notes?.[participant?.id] === attendanceData?.notes}
                          >
                            Save Notes
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">
                          Recent Participation History
                        </label>
                        <div className="space-y-2">
                          {history?.map((entry, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                              <div>
                                <p className="text-sm font-medium text-foreground">{entry?.activity}</p>
                                <p className="text-xs text-muted-foreground">{entry?.date}</p>
                              </div>
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getEngagementColor(entry?.engagement)}`}>
                                {entry?.engagement}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {attendanceData?.engagement && (
                        <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="TrendingUp" size={16} color="var(--color-accent)" />
                            <span className="text-sm font-medium text-accent">Engagement Insights</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {attendanceData?.engagement === 'high' && 
                              `${participant?.name} shows excellent engagement. Consider similar activities.`}
                            {attendanceData?.engagement === 'medium' && 
                              `${participant?.name} shows moderate engagement. Try variations to increase interest.`}
                            {attendanceData?.engagement === 'low' && 
                              `${participant?.name} shows low engagement. Consider alternative activities based on their interests.`}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AttendanceTracker;