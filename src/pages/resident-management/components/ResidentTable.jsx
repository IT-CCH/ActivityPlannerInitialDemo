import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

import { Checkbox } from '../../../components/ui/Checkbox';

const ResidentTable = ({ 
  residents, 
  selectedResidents, 
  onSelectResident, 
  onSelectAll, 
  onEditResident, 
  onViewHistory, 
  onAssignActivity,
  searchTerm,
  onSearchChange,
  sortConfig,
  onSort
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(residents?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentResidents = residents?.slice(startIndex, endIndex);

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const getEngagementBadge = (level) => {
    const badges = {
      High: 'bg-success/10 text-success border-success/20',
      Medium: 'bg-warning/10 text-warning border-warning/20',
      Low: 'bg-error/10 text-error border-error/20'
    };
    return badges?.[level] || badges?.Medium;
  };

  const getMobilityBadge = (level) => {
    const badges = {
      Independent: 'bg-success/10 text-success border-success/20',
      'Assisted Walking': 'bg-warning/10 text-warning border-warning/20',
      'Wheelchair': 'bg-accent/10 text-accent border-accent/20',
      'Bed Bound': 'bg-error/10 text-error border-error/20'
    };
    return badges?.[level] || badges?.Independent;
  };

  return (
    <div className="bg-card rounded-lg border border-border clinical-shadow">
      {/* Table Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-foreground">
              Residents ({residents?.length})
            </h3>
            {selectedResidents?.length > 0 && (
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
                {selectedResidents?.length} selected
              </span>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Icon 
                name="Search" 
                size={20} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
              <Input
                type="search"
                placeholder="Search residents..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e?.target?.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="w-12 p-4">
                <Checkbox
                  checked={selectedResidents?.length === residents?.length && residents?.length > 0}
                  onChange={onSelectAll}
                  indeterminate={selectedResidents?.length > 0 && selectedResidents?.length < residents?.length}
                />
              </th>
              {[
                { key: 'name', label: 'Name' },
                { key: 'age', label: 'Age' },
                { key: 'healthConditions', label: 'Health Conditions' },
                { key: 'mobilityLevel', label: 'Mobility' },
                { key: 'engagementLevel', label: 'Engagement' },
                { key: 'lastActivity', label: 'Last Activity' }
              ]?.map((column) => (
                <th 
                  key={column?.key}
                  className="text-left p-4 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-clinical"
                  onClick={() => onSort(column?.key)}
                >
                  <div className="flex items-center space-x-2">
                    <span>{column?.label}</span>
                    <Icon name={getSortIcon(column?.key)} size={16} />
                  </div>
                </th>
              ))}
              <th className="w-32 p-4 text-center font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentResidents?.map((resident) => (
              <tr key={resident?.id} className="border-t border-border hover:bg-muted/30 transition-clinical">
                <td className="p-4">
                  <Checkbox
                    checked={selectedResidents?.includes(resident?.id)}
                    onChange={() => onSelectResident(resident?.id)}
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-medium text-sm">
                        {resident?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{resident?.name}</div>
                      <div className="text-sm text-muted-foreground">Room {resident?.roomNumber}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-foreground">{resident?.age}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {resident?.healthConditions?.slice(0, 2)?.map((condition, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                      >
                        {condition}
                      </span>
                    ))}
                    {resident?.healthConditions?.length > 2 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                        +{resident?.healthConditions?.length - 2}
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-md border ${getMobilityBadge(resident?.mobilityLevel)}`}>
                    {resident?.mobilityLevel}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-md border ${getEngagementBadge(resident?.engagementLevel)}`}>
                    {resident?.engagementLevel}
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">
                  {resident?.lastActivity}
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEditResident(resident)}
                      className="h-8 w-8"
                    >
                      <Icon name="Edit" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewHistory(resident)}
                      className="h-8 w-8"
                    >
                      <Icon name="History" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onAssignActivity(resident)}
                      className="h-8 w-8"
                    >
                      <Icon name="Calendar" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden">
        {currentResidents?.map((resident) => (
          <div key={resident?.id} className="p-4 border-b border-border last:border-b-0">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  checked={selectedResidents?.includes(resident?.id)}
                  onChange={() => onSelectResident(resident?.id)}
                />
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-medium">
                    {resident?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-foreground">{resident?.name}</div>
                  <div className="text-sm text-muted-foreground">Age {resident?.age} • Room {resident?.roomNumber}</div>
                </div>
              </div>
              <div className="flex space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEditResident(resident)}
                  className="h-8 w-8"
                >
                  <Icon name="Edit" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onViewHistory(resident)}
                  className="h-8 w-8"
                >
                  <Icon name="History" size={16} />
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Mobility:</span>
                <span className={`px-2 py-1 text-xs rounded-md border ${getMobilityBadge(resident?.mobilityLevel)}`}>
                  {resident?.mobilityLevel}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Engagement:</span>
                <span className={`px-2 py-1 text-xs rounded-md border ${getEngagementBadge(resident?.engagementLevel)}`}>
                  {resident?.engagementLevel}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Last Activity:</span>
                <span className="text-sm text-foreground">{resident?.lastActivity}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(endIndex, residents?.length)} of {residents?.length} residents
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <Icon name="ChevronLeft" size={16} />
                Previous
              </Button>
              <span className="text-sm text-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResidentTable;