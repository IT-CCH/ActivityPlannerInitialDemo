import React from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';


const FilterPanel = ({ 
  timeRange, 
  setTimeRange, 
  dateRange, 
  setDateRange, 
  selectedCategories, 
  setSelectedCategories,
  onExportPDF,
  onExportCSV,
  onGenerateReport
}) => {
  const timeRangeOptions = [
    { value: 'daily', label: 'Daily View' },
    { value: 'weekly', label: 'Weekly View' },
    { value: 'monthly', label: 'Monthly View' },
    { value: 'quarterly', label: 'Quarterly View' }
  ];

  const dateRangeOptions = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const categoryOptions = [
    { value: 'physical', label: 'Physical Activities' },
    { value: 'cognitive', label: 'Cognitive Activities' },
    { value: 'social', label: 'Social Activities' },
    { value: 'creative', label: 'Creative Activities' },
    { value: 'therapeutic', label: 'Therapeutic Activities' },
    { value: 'recreational', label: 'Recreational Activities' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 clinical-shadow mb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Report Filters</h3>
          <p className="text-sm text-muted-foreground">
            Customize your analytics view and export options
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="FileText"
            iconPosition="left"
            onClick={onExportPDF}
          >
            Export PDF
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={onExportCSV}
          >
            Export CSV
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="BarChart3"
            iconPosition="left"
            onClick={onGenerateReport}
          >
            Generate Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Time Range"
          options={timeRangeOptions}
          value={timeRange}
          onChange={setTimeRange}
          className="w-full"
        />

        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={dateRange}
          onChange={setDateRange}
          className="w-full"
        />

        <Select
          label="Activity Categories"
          options={categoryOptions}
          value={selectedCategories}
          onChange={setSelectedCategories}
          multiple
          searchable
          clearable
          placeholder="All categories"
          className="w-full"
        />

        <div className="flex items-end">
          <Button
            variant="secondary"
            size="default"
            iconName="RefreshCw"
            iconPosition="left"
            fullWidth
            onClick={() => {
              setTimeRange('monthly');
              setDateRange('last30days');
              setSelectedCategories([]);
            }}
          >
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;