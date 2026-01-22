import React, { useState, useMemo } from 'react';

import Header from '../../components/ui/Header';
import FilterToolbar from './components/FilterToolbar';
import ResidentTable from './components/ResidentTable';
import ResidentModal from './components/ResidentModal';
import BulkImportModal from './components/BulkImportModal';
import ResidentHistoryModal from './components/ResidentHistoryModal';

const ResidentManagement = () => {
  const [residents, setResidents] = useState([
    {
      id: 1,
      name: "Margaret Thompson",
      age: 78,
      roomNumber: "101A",
      mobilityLevel: "Independent",
      healthConditions: ["Diabetes", "Hypertension"],
      interests: ["Reading", "Music", "Gardening"],
      engagementLevel: "High",
      lastActivity: "2025-01-03",
      emergencyContact: "Sarah Thompson",
      emergencyPhone: "(555) 123-4567",
      notes: "Enjoys leading group activities and helping other residents"
    },
    {
      id: 2,
      name: "Robert Chen",
      age: 82,
      roomNumber: "102B",
      mobilityLevel: "Assisted Walking",
      healthConditions: ["Arthritis", "Heart Disease"],
      interests: ["Chess", "Movies", "Socializing"],
      engagementLevel: "Medium",
      lastActivity: "2025-01-02",
      emergencyContact: "Linda Chen",
      emergencyPhone: "(555) 234-5678",
      notes: "Prefers quiet activities, excellent chess player"
    },
    {
      id: 3,
      name: "Eleanor Rodriguez",
      age: 85,
      roomNumber: "103C",
      mobilityLevel: "Wheelchair",
      healthConditions: ["Dementia", "Depression"],
      interests: ["Music", "Pet Therapy", "Arts & Crafts"],
      engagementLevel: "Low",
      lastActivity: "2024-12-28",
      emergencyContact: "Maria Rodriguez",
      emergencyPhone: "(555) 345-6789",
      notes: "Responds well to music therapy and pet visits"
    },
    {
      id: 4,
      name: "William Foster",
      age: 76,
      roomNumber: "104A",
      mobilityLevel: "Independent",
      healthConditions: ["COPD", "Anxiety"],
      interests: ["Cooking", "Exercise", "Games"],
      engagementLevel: "High",
      lastActivity: "2025-01-03",
      emergencyContact: "James Foster",
      emergencyPhone: "(555) 456-7890",
      notes: "Former chef, loves cooking demonstrations"
    },
    {
      id: 5,
      name: "Dorothy Williams",
      age: 89,
      roomNumber: "105B",
      mobilityLevel: "Bed Bound",
      healthConditions: ["Dementia", "Diabetes", "Hypertension"],
      interests: ["Music", "Reading"],
      engagementLevel: "Low",
      lastActivity: "2024-12-30",
      emergencyContact: "Patricia Williams",
      emergencyPhone: "(555) 567-8901",
      notes: "Requires one-on-one attention, enjoys being read to"
    },
    {
      id: 6,
      name: "Frank Martinez",
      age: 80,
      roomNumber: "106C",
      mobilityLevel: "Assisted Walking",
      healthConditions: ["Arthritis", "Depression"],
      interests: ["Gardening", "Music", "Socializing"],
      engagementLevel: "Medium",
      lastActivity: "2025-01-01",
      emergencyContact: "Carlos Martinez",
      emergencyPhone: "(555) 678-9012",
      notes: "Enjoys outdoor activities when weather permits"
    }
  ]);

  const [filters, setFilters] = useState({
    mobility: '',
    engagement: '',
    healthCondition: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [selectedResidents, setSelectedResidents] = useState([]);

  // Modal states
  const [isResidentModalOpen, setIsResidentModalOpen] = useState(false);
  const [isBulkImportModalOpen, setIsBulkImportModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [selectedResident, setSelectedResident] = useState(null);
  const [modalMode, setModalMode] = useState('add');

  // Filter and search logic
  const filteredAndSortedResidents = useMemo(() => {
    let filtered = residents?.filter(resident => {
      const matchesSearch = resident?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           resident?.roomNumber?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      
      const matchesMobility = !filters?.mobility || resident?.mobilityLevel === filters?.mobility;
      const matchesEngagement = !filters?.engagement || resident?.engagementLevel === filters?.engagement;
      const matchesHealth = !filters?.healthCondition || 
                           resident?.healthConditions?.includes(filters?.healthCondition);

      return matchesSearch && matchesMobility && matchesEngagement && matchesHealth;
    });

    // Sort
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'age') {
        aValue = parseInt(aValue);
        bValue = parseInt(bValue);
      } else if (sortConfig?.key === 'healthConditions') {
        aValue = aValue?.length;
        bValue = bValue?.length;
      } else if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [residents, filters, searchTerm, sortConfig]);

  // Event handlers
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const handleClearFilters = () => {
    setFilters({ mobility: '', engagement: '', healthCondition: '' });
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectResident = (residentId) => {
    setSelectedResidents(prev => 
      prev?.includes(residentId) 
        ? prev?.filter(id => id !== residentId)
        : [...prev, residentId]
    );
  };

  const handleSelectAll = () => {
    setSelectedResidents(
      selectedResidents?.length === filteredAndSortedResidents?.length 
        ? [] 
        : filteredAndSortedResidents?.map(r => r?.id)
    );
  };

  const handleAddResident = () => {
    setSelectedResident(null);
    setModalMode('add');
    setIsResidentModalOpen(true);
  };

  const handleEditResident = (resident) => {
    setSelectedResident(resident);
    setModalMode('edit');
    setIsResidentModalOpen(true);
  };

  const handleSaveResident = (residentData) => {
    if (modalMode === 'add') {
      setResidents(prev => [...prev, residentData]);
    } else {
      setResidents(prev => prev?.map(r => r?.id === residentData?.id ? residentData : r));
    }
  };

  const handleViewHistory = (resident) => {
    setSelectedResident(resident);
    setIsHistoryModalOpen(true);
  };

  const handleAssignActivity = (resident) => {
    // This would typically navigate to activity assignment page
    console.log('Assign activity to:', resident?.name);
  };

  const handleBulkImport = (importedResidents) => {
    setResidents(prev => [...prev, ...importedResidents]);
  };

  const handleBulkActions = () => {
    console.log('Bulk actions for:', selectedResidents);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <FilterToolbar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            onAddResident={handleAddResident}
            onBulkImport={() => setIsBulkImportModalOpen(true)}
            selectedCount={selectedResidents?.length}
            onBulkActions={handleBulkActions}
          />

          <ResidentTable
            residents={filteredAndSortedResidents}
            selectedResidents={selectedResidents}
            onSelectResident={handleSelectResident}
            onSelectAll={handleSelectAll}
            onEditResident={handleEditResident}
            onViewHistory={handleViewHistory}
            onAssignActivity={handleAssignActivity}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </div>
      </main>
      {/* Modals */}
      <ResidentModal
        isOpen={isResidentModalOpen}
        onClose={() => setIsResidentModalOpen(false)}
        resident={selectedResident}
        onSave={handleSaveResident}
        mode={modalMode}
      />
      <BulkImportModal
        isOpen={isBulkImportModalOpen}
        onClose={() => setIsBulkImportModalOpen(false)}
        onImport={handleBulkImport}
      />
      <ResidentHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        resident={selectedResident}
      />
    </div>
  );
};

export default ResidentManagement;