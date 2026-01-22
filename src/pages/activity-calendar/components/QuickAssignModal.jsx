import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const QuickAssignModal = ({ 
  isOpen, 
  onClose, 
  onAssign,
  residents,
  selectedActivity 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResidents, setSelectedResidents] = useState([]);
  const [filterCriteria, setFilterCriteria] = useState({
    mobilityLevel: '',
    interests: '',
    healthConditions: ''
  });

  const filteredResidents = residents?.filter(resident => {
    const matchesSearch = resident?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesMobility = !filterCriteria?.mobilityLevel || 
      resident?.mobilityLevel === filterCriteria?.mobilityLevel;
    const matchesInterests = !filterCriteria?.interests || 
      resident?.interests?.some(interest => 
        interest?.toLowerCase()?.includes(filterCriteria?.interests?.toLowerCase())
      );
    
    return matchesSearch && matchesMobility && matchesInterests;
  });

  const handleResidentToggle = (residentId) => {
    setSelectedResidents(prev => 
      prev?.includes(residentId)
        ? prev?.filter(id => id !== residentId)
        : [...prev, residentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedResidents?.length === filteredResidents?.length) {
      setSelectedResidents([]);
    } else {
      setSelectedResidents(filteredResidents?.map(r => r?.id));
    }
  };

  const handleAssign = () => {
    onAssign(selectedResidents);
    setSelectedResidents([]);
    setSearchTerm('');
    onClose();
  };

  const getEngagementColor = (level) => {
    const colors = {
      'High': 'text-success',
      'Medium': 'text-warning',
      'Low': 'text-error'
    };
    return colors?.[level] || 'text-muted-foreground';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[80vh] bg-card border border-border rounded-lg clinical-shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Quick Assign Residents
            </h2>
            {selectedActivity && (
              <p className="text-sm text-muted-foreground mt-1">
                To: {selectedActivity?.title}
              </p>
            )}
          </div>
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

        {/* Search and Filters */}
        <div className="p-6 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              type="search"
              placeholder="Search residents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
            />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {selectedResidents?.length} of {filteredResidents?.length} selected
              </span>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
              >
                {selectedResidents?.length === filteredResidents?.length ? 'Deselect All' : 'Select All'}
              </Button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-muted-foreground mr-2">Quick filters:</span>
            
            <Button
              variant={filterCriteria?.mobilityLevel === 'High' ? "default" : "outline"}
              size="xs"
              onClick={() => setFilterCriteria(prev => ({
                ...prev,
                mobilityLevel: prev?.mobilityLevel === 'High' ? '' : 'High'
              }))}
            >
              High Mobility
            </Button>
            
            <Button
              variant={filterCriteria?.interests === 'music' ? "default" : "outline"}
              size="xs"
              onClick={() => setFilterCriteria(prev => ({
                ...prev,
                interests: prev?.interests === 'music' ? '' : 'music'
              }))}
            >
              Music Lovers
            </Button>
            
            <Button
              variant={filterCriteria?.interests === 'art' ? "default" : "outline"}
              size="xs"
              onClick={() => setFilterCriteria(prev => ({
                ...prev,
                interests: prev?.interests === 'art' ? '' : 'art'
              }))}
            >
              Art Enthusiasts
            </Button>
          </div>
        </div>

        {/* Residents List */}
        <div className="overflow-y-auto max-h-96">
          <div className="p-6 space-y-3">
            {filteredResidents?.map((resident) => (
              <div
                key={resident?.id}
                className={`p-4 border rounded-lg transition-clinical cursor-pointer hover:bg-muted/50 ${
                  selectedResidents?.includes(resident?.id)
                    ? 'border-primary bg-primary/5' :'border-border'
                }`}
                onClick={() => handleResidentToggle(resident?.id)}
              >
                <div className="flex items-start space-x-3">
                  <Checkbox
                    checked={selectedResidents?.includes(resident?.id)}
                    onChange={() => handleResidentToggle(resident?.id)}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">
                        {resident?.name}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-muted-foreground">
                          Room {resident?.room}
                        </span>
                        <span className={`text-xs font-medium ${getEngagementColor(resident?.lastEngagement)}`}>
                          {resident?.lastEngagement} Engagement
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>Age: {resident?.age}</span>
                      <span>Mobility: {resident?.mobilityLevel}</span>
                      <span>Interests: {resident?.interests?.slice(0, 2)?.join(', ')}</span>
                    </div>
                    
                    {resident?.healthConditions?.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs text-warning">
                          Conditions: {resident?.healthConditions?.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {filteredResidents?.length === 0 && (
              <div className="text-center py-8">
                <Icon name="Users" size={32} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  No residents match your search criteria
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleAssign}
            disabled={selectedResidents?.length === 0}
            iconName="UserPlus"
            iconPosition="left"
            iconSize={16}
          >
            Assign {selectedResidents?.length} Residents
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickAssignModal;