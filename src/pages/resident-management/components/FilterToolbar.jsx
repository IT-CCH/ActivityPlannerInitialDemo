import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterToolbar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  onAddResident, 
  onBulkImport,
  selectedCount,
  onBulkActions
}) => {
  const mobilityOptions = [
    { value: '', label: 'All Mobility Levels' },
    { value: 'Independent', label: 'Independent' },
    { value: 'Assisted Walking', label: 'Assisted Walking' },
    { value: 'Wheelchair', label: 'Wheelchair' },
    { value: 'Bed Bound', label: 'Bed Bound' }
  ];

  const engagementOptions = [
    { value: '', label: 'All Engagement Levels' },
    { value: 'High', label: 'High Engagement' },
    { value: 'Medium', label: 'Medium Engagement' },
    { value: 'Low', label: 'Low Engagement' }
  ];

  const healthConditionOptions = [
    { value: '', label: 'All Health Conditions' },
    { value: 'Dementia', label: 'Dementia' },
    { value: 'Diabetes', label: 'Diabetes' },
    { value: 'Arthritis', label: 'Arthritis' },
    { value: 'Heart Disease', label: 'Heart Disease' },
    { value: 'Hypertension', label: 'Hypertension' },
    { value: 'Depression', label: 'Depression' }
  ];

  const hasActiveFilters = filters?.mobility || filters?.engagement || filters?.healthCondition;

  return (
    <div className="bg-card rounded-lg border border-border clinical-shadow mb-6">
      <div className="p-6">
        {/* Top Row - Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-foreground">Resident Management</h2>
            {selectedCount > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {selectedCount} resident{selectedCount !== 1 ? 's' : ''} selected
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onBulkActions}
                  iconName="MoreHorizontal"
                  iconPosition="right"
                >
                  Bulk Actions
                </Button>
              </div>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={onBulkImport}
              iconName="Upload"
              iconPosition="left"
            >
              Bulk Import
            </Button>
            <Button
              variant="default"
              onClick={onAddResident}
              iconName="Plus"
              iconPosition="left"
            >
              Add Resident
            </Button>
          </div>
        </div>

        {/* Filter Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Mobility Level"
            options={mobilityOptions}
            value={filters?.mobility}
            onChange={(value) => onFilterChange('mobility', value)}
            className="w-full"
          />
          
          <Select
            label="Engagement Level"
            options={engagementOptions}
            value={filters?.engagement}
            onChange={(value) => onFilterChange('engagement', value)}
            className="w-full"
          />
          
          <Select
            label="Health Condition"
            options={healthConditionOptions}
            value={filters?.healthCondition}
            onChange={(value) => onFilterChange('healthCondition', value)}
            className="w-full"
          />
          
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={onClearFilters}
              disabled={!hasActiveFilters}
              iconName="X"
              iconPosition="left"
              className="w-full"
            >
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {filters?.mobility && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
                  Mobility: {filters?.mobility}
                  <button
                    onClick={() => onFilterChange('mobility', '')}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </span>
              )}
              {filters?.engagement && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
                  Engagement: {filters?.engagement}
                  <button
                    onClick={() => onFilterChange('engagement', '')}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </span>
              )}
              {filters?.healthCondition && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
                  Health: {filters?.healthCondition}
                  <button
                    onClick={() => onFilterChange('healthCondition', '')}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterToolbar;