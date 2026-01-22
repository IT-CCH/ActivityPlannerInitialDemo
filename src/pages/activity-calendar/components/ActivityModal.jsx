import React, { useState, useEffect } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ActivityModal = ({ 
  isOpen, 
  onClose, 
  onSave, 
  activity = null,
  selectedDate = null,
  residents = [],
  staff = []
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    startTime: '',
    endTime: '',
    duration: 60,
    requirements: '',
    assignedResidents: [],
    assignedStaff: '',
    location: '',
    maxParticipants: 10,
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (activity) {
      setFormData({
        title: activity?.title || '',
        description: activity?.description || '',
        type: activity?.type || '',
        startTime: activity?.start ? activity?.start?.toTimeString()?.slice(0, 5) : '',
        endTime: activity?.end ? activity?.end?.toTimeString()?.slice(0, 5) : '',
        duration: activity?.duration || 60,
        requirements: activity?.requirements || '',
        assignedResidents: activity?.assignedResidents || [],
        assignedStaff: activity?.staff || '',
        location: activity?.location || '',
        maxParticipants: activity?.maxParticipants || 10,
        notes: activity?.notes || ''
      });
    } else if (selectedDate) {
      const defaultStart = new Date(selectedDate);
      defaultStart?.setHours(10, 0, 0, 0);
      const defaultEnd = new Date(defaultStart);
      defaultEnd?.setHours(11, 0, 0, 0);
      
      setFormData(prev => ({
        ...prev,
        startTime: defaultStart?.toTimeString()?.slice(0, 5),
        endTime: defaultEnd?.toTimeString()?.slice(0, 5)
      }));
    }
  }, [activity, selectedDate]);

  const activityTypes = [
    { value: 'Physical', label: 'Physical Activity' },
    { value: 'Mental', label: 'Mental Stimulation' },
    { value: 'Social', label: 'Social Interaction' },
    { value: 'Creative', label: 'Creative Arts' },
    { value: 'Therapeutic', label: 'Therapeutic' },
    { value: 'Educational', label: 'Educational' },
    { value: 'Entertainment', label: 'Entertainment' }
  ];

  const staffOptions = staff?.map(member => ({
    value: member?.id,
    label: `${member?.name} - ${member?.role}`
  }));

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleResidentToggle = (residentId) => {
    setFormData(prev => ({
      ...prev,
      assignedResidents: prev?.assignedResidents?.includes(residentId)
        ? prev?.assignedResidents?.filter(id => id !== residentId)
        : [...prev?.assignedResidents, residentId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.title?.trim()) newErrors.title = 'Activity title is required';
    if (!formData?.type) newErrors.type = 'Activity type is required';
    if (!formData?.startTime) newErrors.startTime = 'Start time is required';
    if (!formData?.endTime) newErrors.endTime = 'End time is required';
    if (!formData?.assignedStaff) newErrors.assignedStaff = 'Staff assignment is required';
    
    if (formData?.startTime && formData?.endTime) {
      const start = new Date(`2000-01-01T${formData.startTime}`);
      const end = new Date(`2000-01-01T${formData.endTime}`);
      if (end <= start) {
        newErrors.endTime = 'End time must be after start time';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-card border border-border rounded-lg clinical-shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {activity ? 'Edit Activity' : 'Create New Activity'}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          >
            <span className="sr-only">Close</span>
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Activity Title"
                  type="text"
                  placeholder="Enter activity name"
                  value={formData?.title}
                  onChange={(e) => handleInputChange('title', e?.target?.value)}
                  error={errors?.title}
                  required
                />
              </div>
              
              <Select
                label="Activity Type"
                options={activityTypes}
                value={formData?.type}
                onChange={(value) => handleInputChange('type', value)}
                error={errors?.type}
                required
              />
              
              <Input
                label="Location"
                type="text"
                placeholder="Activity room, garden, etc."
                value={formData?.location}
                onChange={(e) => handleInputChange('location', e?.target?.value)}
              />
            </div>

            {/* Timing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Start Time"
                type="time"
                value={formData?.startTime}
                onChange={(e) => handleInputChange('startTime', e?.target?.value)}
                error={errors?.startTime}
                required
              />
              
              <Input
                label="End Time"
                type="time"
                value={formData?.endTime}
                onChange={(e) => handleInputChange('endTime', e?.target?.value)}
                error={errors?.endTime}
                required
              />
              
              <Input
                label="Max Participants"
                type="number"
                min="1"
                max="50"
                value={formData?.maxParticipants}
                onChange={(e) => handleInputChange('maxParticipants', parseInt(e?.target?.value))}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={3}
                placeholder="Describe the activity..."
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
              />
            </div>

            {/* Staff Assignment */}
            <Select
              label="Assigned Staff"
              options={staffOptions}
              value={formData?.assignedStaff}
              onChange={(value) => handleInputChange('assignedStaff', value)}
              error={errors?.assignedStaff}
              required
              searchable
            />

            {/* Resident Assignment */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Assign Residents ({formData?.assignedResidents?.length} selected)
              </label>
              <div className="max-h-48 overflow-y-auto border border-border rounded-md bg-muted/20">
                <div className="p-3 space-y-2">
                  {residents?.map((resident) => (
                    <div key={resident?.id} className="flex items-center space-x-3">
                      <Checkbox
                        checked={formData?.assignedResidents?.includes(resident?.id)}
                        onChange={() => handleResidentToggle(resident?.id)}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {resident?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Room {resident?.room} • {resident?.mobilityLevel}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Requirements & Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Requirements
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Equipment, space, etc."
                  value={formData?.requirements}
                  onChange={(e) => handleInputChange('requirements', e?.target?.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Notes
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Additional notes..."
                  value={formData?.notes}
                  onChange={(e) => handleInputChange('notes', e?.target?.value)}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border bg-muted/20">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              iconName="Save"
              iconPosition="left"
              iconSize={16}
            >
              {activity ? 'Update Activity' : 'Create Activity'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ActivityModal;