import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';


const ResidentModal = ({ isOpen, onClose, resident, onSave, mode = 'add' }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    roomNumber: '',
    mobilityLevel: '',
    healthConditions: [],
    interests: [],
    emergencyContact: '',
    emergencyPhone: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (resident && mode === 'edit') {
      setFormData({
        name: resident?.name || '',
        age: resident?.age?.toString() || '',
        roomNumber: resident?.roomNumber || '',
        mobilityLevel: resident?.mobilityLevel || '',
        healthConditions: resident?.healthConditions || [],
        interests: resident?.interests || [],
        emergencyContact: resident?.emergencyContact || '',
        emergencyPhone: resident?.emergencyPhone || '',
        notes: resident?.notes || ''
      });
    } else {
      setFormData({
        name: '',
        age: '',
        roomNumber: '',
        mobilityLevel: '',
        healthConditions: [],
        interests: [],
        emergencyContact: '',
        emergencyPhone: '',
        notes: ''
      });
    }
    setErrors({});
  }, [resident, mode, isOpen]);

  const mobilityOptions = [
    { value: 'Independent', label: 'Independent' },
    { value: 'Assisted Walking', label: 'Assisted Walking' },
    { value: 'Wheelchair', label: 'Wheelchair' },
    { value: 'Bed Bound', label: 'Bed Bound' }
  ];

  const healthConditionOptions = [
    { value: 'Dementia', label: 'Dementia' },
    { value: 'Diabetes', label: 'Diabetes' },
    { value: 'Arthritis', label: 'Arthritis' },
    { value: 'Heart Disease', label: 'Heart Disease' },
    { value: 'Hypertension', label: 'Hypertension' },
    { value: 'Depression', label: 'Depression' },
    { value: 'Anxiety', label: 'Anxiety' },
    { value: 'COPD', label: 'COPD' }
  ];

  const interestOptions = [
    { value: 'Music', label: 'Music' },
    { value: 'Reading', label: 'Reading' },
    { value: 'Gardening', label: 'Gardening' },
    { value: 'Arts & Crafts', label: 'Arts & Crafts' },
    { value: 'Games', label: 'Games' },
    { value: 'Exercise', label: 'Exercise' },
    { value: 'Cooking', label: 'Cooking' },
    { value: 'Movies', label: 'Movies' },
    { value: 'Socializing', label: 'Socializing' },
    { value: 'Pet Therapy', label: 'Pet Therapy' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData?.age || formData?.age < 1 || formData?.age > 120) {
      newErrors.age = 'Please enter a valid age (1-120)';
    }

    if (!formData?.roomNumber?.trim()) {
      newErrors.roomNumber = 'Room number is required';
    }

    if (!formData?.mobilityLevel) {
      newErrors.mobilityLevel = 'Mobility level is required';
    }

    if (!formData?.emergencyContact?.trim()) {
      newErrors.emergencyContact = 'Emergency contact is required';
    }

    if (!formData?.emergencyPhone?.trim()) {
      newErrors.emergencyPhone = 'Emergency phone is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      const residentData = {
        ...formData,
        age: parseInt(formData?.age),
        id: resident?.id || Date.now(),
        engagementLevel: resident?.engagementLevel || 'Medium',
        lastActivity: resident?.lastActivity || 'Never'
      };
      onSave(residentData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-card rounded-lg border border-border clinical-shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {mode === 'edit' ? 'Edit Resident' : 'Add New Resident'}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Basic Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="Enter resident's full name"
                  value={formData?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  error={errors?.name}
                  required
                />
                
                <Input
                  label="Age"
                  type="number"
                  placeholder="Enter age"
                  value={formData?.age}
                  onChange={(e) => handleInputChange('age', e?.target?.value)}
                  error={errors?.age}
                  min="1"
                  max="120"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Room Number"
                  type="text"
                  placeholder="e.g., 101A"
                  value={formData?.roomNumber}
                  onChange={(e) => handleInputChange('roomNumber', e?.target?.value)}
                  error={errors?.roomNumber}
                  required
                />
                
                <Select
                  label="Mobility Level"
                  options={mobilityOptions}
                  value={formData?.mobilityLevel}
                  onChange={(value) => handleInputChange('mobilityLevel', value)}
                  error={errors?.mobilityLevel}
                  required
                />
              </div>
            </div>

            {/* Health & Interests */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Health & Interests</h3>
              
              <Select
                label="Health Conditions"
                description="Select all applicable conditions"
                options={healthConditionOptions}
                value={formData?.healthConditions}
                onChange={(value) => handleInputChange('healthConditions', value)}
                multiple
                searchable
              />
              
              <Select
                label="Interests & Hobbies"
                description="Select resident's interests for activity planning"
                options={interestOptions}
                value={formData?.interests}
                onChange={(value) => handleInputChange('interests', value)}
                multiple
                searchable
              />
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Emergency Contact</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Contact Name"
                  type="text"
                  placeholder="Emergency contact name"
                  value={formData?.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e?.target?.value)}
                  error={errors?.emergencyContact}
                  required
                />
                
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={formData?.emergencyPhone}
                  onChange={(e) => handleInputChange('emergencyPhone', e?.target?.value)}
                  error={errors?.emergencyPhone}
                  required
                />
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Additional Notes</h3>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Care Notes & Special Instructions
                </label>
                <textarea
                  className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                  placeholder="Enter any special care instructions, preferences, or important notes..."
                  value={formData?.notes}
                  onChange={(e) => handleInputChange('notes', e?.target?.value)}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border bg-muted/30">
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
            >
              {mode === 'edit' ? 'Update Resident' : 'Add Resident'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResidentModal;