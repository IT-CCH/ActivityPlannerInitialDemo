import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CalendarFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  activityTypes,
  staff,
  residents 
}) => {
  const activityTypeOptions = [
    { value: '', label: 'All Activity Types' },
    ...activityTypes?.map(type => ({ value: type, label: type }))
  ];

  const staffOptions = [
    { value: '', label: 'All Staff Members' },
    ...staff?.map(member => ({ value: member?.id, label: member?.name }))
  ];

  const residentOptions = [
    { value: '', label: 'All Residents' },
    ...residents?.map(resident => ({ value: resident?.id, label: resident?.name }))
  ];

  const hasActiveFilters = Object.values(filters)?.some(value => value !== '');

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Filters</h3>
          {hasActiveFilters && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              Active
            </span>
          )}
        </div>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <Input
          type="search"
          placeholder="Search activities..."
          value={filters?.search}
          onChange={(e) => onFilterChange('search', e?.target?.value)}
        />

        {/* Activity Type Filter */}
        <Select
          options={activityTypeOptions}
          value={filters?.activityType}
          onChange={(value) => onFilterChange('activityType', value)}
          placeholder="Filter by type"
        />

        {/* Staff Filter */}
        <Select
          options={staffOptions}
          value={filters?.staff}
          onChange={(value) => onFilterChange('staff', value)}
          placeholder="Filter by staff"
          searchable
        />

        {/* Resident Filter */}
        <Select
          options={residentOptions}
          value={filters?.resident}
          onChange={(value) => onFilterChange('resident', value)}
          placeholder="Filter by resident"
          searchable
        />
      </div>
      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
        <span className="text-sm font-medium text-muted-foreground mr-2">Quick filters:</span>
        
        <Button
          variant={filters?.activityType === 'Physical' ? "default" : "outline"}
          size="xs"
          onClick={() => onFilterChange('activityType', 
            filters?.activityType === 'Physical' ? '' : 'Physical'
          )}
        >
          Physical
        </Button>
        
        <Button
          variant={filters?.activityType === 'Social' ? "default" : "outline"}
          size="xs"
          onClick={() => onFilterChange('activityType', 
            filters?.activityType === 'Social' ? '' : 'Social'
          )}
        >
          Social
        </Button>
        
        <Button
          variant={filters?.activityType === 'Creative' ? "default" : "outline"}
          size="xs"
          onClick={() => onFilterChange('activityType', 
            filters?.activityType === 'Creative' ? '' : 'Creative'
          )}
        >
          Creative
        </Button>
        
        <Button
          variant={filters?.activityType === 'Therapeutic' ? "default" : "outline"}
          size="xs"
          onClick={() => onFilterChange('activityType', 
            filters?.activityType === 'Therapeutic' ? '' : 'Therapeutic'
          )}
        >
          Therapeutic
        </Button>
      </div>
    </div>
  );
};

export default CalendarFilters;