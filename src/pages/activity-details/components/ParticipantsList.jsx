import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ParticipantsList = ({ participants, allResidents, onUpdateParticipants }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [mobilityFilter, setMobilityFilter] = useState('all');
  const [selectedResidents, setSelectedResidents] = useState(
    participants?.map(p => p?.id)
  );

  const mobilityOptions = [
    { value: 'all', label: 'All Mobility Levels' },
    { value: 'high', label: 'High Mobility' },
    { value: 'medium', label: 'Medium Mobility' },
    { value: 'low', label: 'Low Mobility' }
  ];

  const filteredResidents = allResidents?.filter(resident => {
    const matchesSearch = resident?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesMobility = mobilityFilter === 'all' || resident?.mobilityLevel === mobilityFilter;
    return matchesSearch && matchesMobility;
  });

  const handleResidentToggle = (residentId) => {
    const newSelected = selectedResidents?.includes(residentId)
      ? selectedResidents?.filter(id => id !== residentId)
      : [...selectedResidents, residentId];
    
    setSelectedResidents(newSelected);
    onUpdateParticipants(newSelected);
  };

  const handleSelectAll = () => {
    const allIds = filteredResidents?.map(r => r?.id);
    setSelectedResidents(allIds);
    onUpdateParticipants(allIds);
  };

  const handleDeselectAll = () => {
    setSelectedResidents([]);
    onUpdateParticipants([]);
  };

  const getMobilityBadgeColor = (level) => {
    switch (level) {
      case 'high': return 'bg-success/10 text-success border-success/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-error/10 text-error border-error/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search residents by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
          />
        </div>
        <div className="w-full sm:w-64">
          <Select
            options={mobilityOptions}
            value={mobilityFilter}
            onChange={setMobilityFilter}
            placeholder="Filter by mobility"
          />
        </div>
      </div>
      {/* Bulk Actions */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            {selectedResidents?.length} of {filteredResidents?.length} residents selected
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSelectAll}
            disabled={selectedResidents?.length === filteredResidents?.length}
          >
            Select All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDeselectAll}
            disabled={selectedResidents?.length === 0}
          >
            Deselect All
          </Button>
        </div>
      </div>
      {/* Residents List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredResidents?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No residents found matching your criteria</p>
          </div>
        ) : (
          filteredResidents?.map((resident) => (
            <div
              key={resident?.id}
              className="flex items-center space-x-4 p-4 bg-card border border-border rounded-lg hover:bg-muted/50 transition-clinical"
            >
              <Checkbox
                checked={selectedResidents?.includes(resident?.id)}
                onChange={() => handleResidentToggle(resident?.id)}
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} color="var(--color-primary)" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-foreground truncate">
                        {resident?.name}
                      </h4>
                      <span className="text-xs text-muted-foreground">
                        Age {resident?.age}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getMobilityBadgeColor(resident?.mobilityLevel)}`}>
                        {resident?.mobilityLevel} mobility
                      </span>
                      {resident?.interests?.slice(0, 2)?.map((interest, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-accent/10 text-accent border border-accent/20"
                        >
                          {interest}
                        </span>
                      ))}
                      {resident?.interests?.length > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{resident?.interests?.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-shrink-0">
                {resident?.healthConditions?.length > 0 && (
                  <div className="flex items-center space-x-1">
                    <Icon name="AlertCircle" size={16} className="text-warning" />
                    <span className="text-xs text-muted-foreground">
                      {resident?.healthConditions?.length} condition{resident?.healthConditions?.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ParticipantsList;