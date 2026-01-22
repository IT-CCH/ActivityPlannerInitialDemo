import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, onClearFilters, onApplyFilters }) => {
  const handleCheckboxChange = (category, value, checked) => {
    const currentValues = filters?.[category] || [];
    const newValues = checked
      ? [...currentValues, value]
      : currentValues?.filter(v => v !== value);
    
    onFilterChange(category, newValues);
  };

  const filterOptions = {
    demographics: [
      { value: 'age_65_75', label: 'Age 65-75' },
      { value: 'age_76_85', label: 'Age 76-85' },
      { value: 'age_86_plus', label: 'Age 86+' },
      { value: 'mobility_high', label: 'High Mobility' },
      { value: 'mobility_medium', label: 'Medium Mobility' },
      { value: 'mobility_low', label: 'Low Mobility' }
    ],
    activityTypes: [
      { value: 'physical', label: 'Physical Activities' },
      { value: 'cognitive', label: 'Cognitive Activities' },
      { value: 'social', label: 'Social Activities' },
      { value: 'creative', label: 'Creative Activities' },
      { value: 'therapeutic', label: 'Therapeutic Activities' },
      { value: 'recreational', label: 'Recreational Activities' }
    ],
    engagementGoals: [
      { value: 'increase_participation', label: 'Increase Participation' },
      { value: 'improve_mood', label: 'Improve Mood' },
      { value: 'enhance_social', label: 'Enhance Social Interaction' },
      { value: 'maintain_cognitive', label: 'Maintain Cognitive Function' },
      { value: 'physical_wellness', label: 'Physical Wellness' },
      { value: 'reduce_isolation', label: 'Reduce Isolation' }
    ],
    confidenceLevel: [
      { value: 'high', label: 'High Confidence (80%+)' },
      { value: 'medium', label: 'Medium Confidence (60-79%)' },
      { value: 'low', label: 'Low Confidence (<60%)' }
    ]
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.reduce((count, filterArray) => {
      return count + (filterArray?.length || 0);
    }, 0);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 clinical-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Filter Recommendations</h3>
          {getActiveFilterCount() > 0 && (
            <span className="px-2 py-1 bg-primary text-white rounded-full text-xs font-medium">
              {getActiveFilterCount()}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          iconName="X"
          iconPosition="left"
        >
          Clear All
        </Button>
      </div>
      {/* Filter Sections */}
      <div className="space-y-6">
        {/* Demographics */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Demographics & Mobility</h4>
          <div className="space-y-2">
            {filterOptions?.demographics?.map((option) => (
              <Checkbox
                key={option?.value}
                label={option?.label}
                checked={filters?.demographics?.includes(option?.value) || false}
                onChange={(e) => handleCheckboxChange('demographics', option?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Activity Types */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Activity Types</h4>
          <div className="space-y-2">
            {filterOptions?.activityTypes?.map((option) => (
              <Checkbox
                key={option?.value}
                label={option?.label}
                checked={filters?.activityTypes?.includes(option?.value) || false}
                onChange={(e) => handleCheckboxChange('activityTypes', option?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Engagement Goals */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Engagement Goals</h4>
          <div className="space-y-2">
            {filterOptions?.engagementGoals?.map((option) => (
              <Checkbox
                key={option?.value}
                label={option?.label}
                checked={filters?.engagementGoals?.includes(option?.value) || false}
                onChange={(e) => handleCheckboxChange('engagementGoals', option?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Confidence Level */}
        <div>
          <h4 className="font-medium text-foreground mb-3">AI Confidence Level</h4>
          <div className="space-y-2">
            {filterOptions?.confidenceLevel?.map((option) => (
              <Checkbox
                key={option?.value}
                label={option?.label}
                checked={filters?.confidenceLevel?.includes(option?.value) || false}
                onChange={(e) => handleCheckboxChange('confidenceLevel', option?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Apply Filters Button */}
      <div className="mt-6 pt-6 border-t border-border">
        <Button
          variant="default"
          fullWidth
          onClick={onApplyFilters}
          iconName="Search"
          iconPosition="left"
        >
          Apply Filters ({getActiveFilterCount()})
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;