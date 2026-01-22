import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkImportModal = ({ isOpen, onClose, onImport }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const sampleData = [
    {
      name: "John Smith",
      age: 78,
      roomNumber: "101A",
      mobilityLevel: "Independent",
      healthConditions: "Diabetes, Hypertension",
      interests: "Reading, Music",
      emergencyContact: "Mary Smith",
      emergencyPhone: "(555) 123-4567"
    },
    {
      name: "Eleanor Johnson",
      age: 82,
      roomNumber: "102B",
      mobilityLevel: "Assisted Walking",
      healthConditions: "Arthritis, Depression",
      interests: "Gardening, Arts & Crafts",
      emergencyContact: "Robert Johnson",
      emergencyPhone: "(555) 234-5678"
    }
  ];

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles?.[0];
    if (file) {
      setUploadedFile(file);
      processFile(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxFiles: 1
  });

  const processFile = async (file) => {
    setIsProcessing(true);
    setErrors([]);
    
    // Simulate file processing
    setTimeout(() => {
      // Mock validation and parsing
      const mockData = [
        {
          row: 1,
          data: {
            name: "John Smith",
            age: 78,
            roomNumber: "101A",
            mobilityLevel: "Independent",
            healthConditions: ["Diabetes", "Hypertension"],
            interests: ["Reading", "Music"],
            emergencyContact: "Mary Smith",
            emergencyPhone: "(555) 123-4567"
          },
          status: 'valid'
        },
        {
          row: 2,
          data: {
            name: "Eleanor Johnson",
            age: 82,
            roomNumber: "102B",
            mobilityLevel: "Assisted Walking",
            healthConditions: ["Arthritis", "Depression"],
            interests: ["Gardening", "Arts & Crafts"],
            emergencyContact: "Robert Johnson",
            emergencyPhone: "(555) 234-5678"
          },
          status: 'valid'
        },
        {
          row: 3,
          data: {
            name: "",
            age: 85,
            roomNumber: "103C",
            mobilityLevel: "Wheelchair",
            healthConditions: ["Dementia"],
            interests: ["Music"],
            emergencyContact: "Jane Doe",
            emergencyPhone: "invalid-phone"
          },
          status: 'error',
          errors: ['Name is required', 'Invalid phone number format']
        }
      ];
      
      setPreviewData(mockData);
      setIsProcessing(false);
    }, 2000);
  };

  const handleImport = () => {
    const validData = previewData?.filter(item => item?.status === 'valid')?.map(item => ({
        ...item?.data,
        id: Date.now() + Math.random(),
        engagementLevel: 'Medium',
        lastActivity: 'Never'
      }));
    
    onImport(validData);
    handleClose();
  };

  const handleClose = () => {
    setUploadedFile(null);
    setPreviewData([]);
    setErrors([]);
    setIsProcessing(false);
    onClose();
  };

  const downloadTemplate = () => {
    const csvContent = `Name,Age,Room Number,Mobility Level,Health Conditions,Interests,Emergency Contact,Emergency Phone
John Smith,78,101A,Independent,"Diabetes, Hypertension","Reading, Music",Mary Smith,(555) 123-4567
Eleanor Johnson,82,102B,Assisted Walking,"Arthritis, Depression","Gardening, Arts & Crafts",Robert Johnson,(555) 234-5678`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resident_import_template.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-lg border border-border clinical-shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Bulk Import Residents</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="h-8 w-8"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Instructions */}
            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="font-medium text-foreground mb-2">Import Instructions</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Upload a CSV or Excel file with resident data</li>
                <li>• Required columns: Name, Age, Room Number, Mobility Level, Emergency Contact, Emergency Phone</li>
                <li>• Optional columns: Health Conditions, Interests (comma-separated)</li>
                <li>• Maximum file size: 10MB</li>
              </ul>
              <Button
                variant="outline"
                size="sm"
                onClick={downloadTemplate}
                iconName="Download"
                iconPosition="left"
                className="mt-3"
              >
                Download Template
              </Button>
            </div>

            {/* File Upload */}
            {!uploadedFile && (
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-clinical ${
                  isDragActive 
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/30'
                }`}
              >
                <input {...getInputProps()} />
                <Icon name="Upload" size={48} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  {isDragActive ? 'Drop your file here' : 'Upload resident data file'}
                </h3>
                <p className="text-muted-foreground mb-4">
                  Drag and drop your CSV or Excel file, or click to browse
                </p>
                <Button variant="outline">
                  Choose File
                </Button>
              </div>
            )}

            {/* Processing */}
            {isProcessing && (
              <div className="text-center py-8">
                <div className="inline-flex items-center space-x-3">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                  <span className="text-foreground">Processing file...</span>
                </div>
              </div>
            )}

            {/* Preview */}
            {previewData?.length > 0 && !isProcessing && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-foreground">Import Preview</h3>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-success">
                      {previewData?.filter(item => item?.status === 'valid')?.length} Valid
                    </span>
                    <span className="text-error">
                      {previewData?.filter(item => item?.status === 'error')?.length} Errors
                    </span>
                  </div>
                </div>

                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="max-h-64 overflow-y-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50 sticky top-0">
                        <tr>
                          <th className="text-left p-3 font-medium">Row</th>
                          <th className="text-left p-3 font-medium">Name</th>
                          <th className="text-left p-3 font-medium">Age</th>
                          <th className="text-left p-3 font-medium">Room</th>
                          <th className="text-left p-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {previewData?.map((item, index) => (
                          <tr key={index} className="border-t border-border">
                            <td className="p-3">{item?.row}</td>
                            <td className="p-3">{item?.data?.name || '-'}</td>
                            <td className="p-3">{item?.data?.age}</td>
                            <td className="p-3">{item?.data?.roomNumber}</td>
                            <td className="p-3">
                              {item?.status === 'valid' ? (
                                <span className="inline-flex items-center px-2 py-1 bg-success/10 text-success text-xs rounded-md">
                                  <Icon name="Check" size={12} className="mr-1" />
                                  Valid
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-1 bg-error/10 text-error text-xs rounded-md">
                                  <Icon name="AlertCircle" size={12} className="mr-1" />
                                  Error
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Errors */}
                {previewData?.some(item => item?.status === 'error') && (
                  <div className="bg-error/5 border border-error/20 rounded-lg p-4">
                    <h4 className="font-medium text-error mb-2">Import Errors</h4>
                    <div className="space-y-2 text-sm">
                      {previewData?.filter(item => item?.status === 'error')?.map((item, index) => (
                          <div key={index}>
                            <span className="font-medium">Row {item?.row}:</span>
                            <ul className="ml-4 list-disc text-error">
                              {item?.errors?.map((error, errorIndex) => (
                                <li key={errorIndex}>{error}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/30">
          <div className="flex items-center space-x-3">
            {uploadedFile && (
              <Button
                variant="outline"
                onClick={() => {
                  setUploadedFile(null);
                  setPreviewData([]);
                  setErrors([]);
                }}
                iconName="RotateCcw"
                iconPosition="left"
              >
                Choose Different File
              </Button>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={handleClose}
            >
              Cancel
            </Button>
            {previewData?.length > 0 && (
              <Button
                variant="default"
                onClick={handleImport}
                disabled={!previewData?.some(item => item?.status === 'valid')}
                iconName="Upload"
                iconPosition="left"
              >
                Import {previewData?.filter(item => item?.status === 'valid')?.length} Residents
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkImportModal;