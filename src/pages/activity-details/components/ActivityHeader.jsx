import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ActivityHeader = ({ activity, onUpdate, onDuplicate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: activity?.name,
    description: activity?.description,
    duration: activity?.duration,
    requirements: activity?.requirements
  });

  const handleSave = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: activity?.name,
      description: activity?.description,
      duration: activity?.duration,
      requirements: activity?.requirements
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border clinical-shadow p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
            <Icon name="Calendar" size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Activity Details</h1>
            <p className="text-sm text-muted-foreground">Manage activity information and participants</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {!isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                iconName="Copy"
                iconPosition="left"
                onClick={onDuplicate}
              >
                Duplicate
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Edit"
                iconPosition="left"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Check"
                iconPosition="left"
                onClick={handleSave}
              >
                Save
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {isEditing ? (
            <Input
              label="Activity Name"
              type="text"
              value={editData?.name}
              onChange={(e) => setEditData({ ...editData, name: e?.target?.value })}
              placeholder="Enter activity name"
            />
          ) : (
            <div>
              <label className="text-sm font-medium text-muted-foreground">Activity Name</label>
              <p className="text-lg font-medium text-foreground mt-1">{activity?.name}</p>
            </div>
          )}

          {isEditing ? (
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                rows={4}
                value={editData?.description}
                onChange={(e) => setEditData({ ...editData, description: e?.target?.value })}
                placeholder="Enter activity description"
              />
            </div>
          ) : (
            <div>
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <p className="text-foreground mt-1 leading-relaxed">{activity?.description}</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {isEditing ? (
              <Input
                label="Duration (minutes)"
                type="number"
                value={editData?.duration}
                onChange={(e) => setEditData({ ...editData, duration: parseInt(e?.target?.value) })}
                placeholder="60"
              />
            ) : (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Duration</label>
                <p className="text-foreground mt-1 font-medium">{activity?.duration} minutes</p>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-muted-foreground">Scheduled Time</label>
              <p className="text-foreground mt-1 font-medium">{activity?.scheduledTime}</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Date</label>
            <p className="text-foreground mt-1 font-medium">{activity?.date}</p>
          </div>

          {isEditing ? (
            <Input
              label="Requirements"
              type="text"
              value={editData?.requirements}
              onChange={(e) => setEditData({ ...editData, requirements: e?.target?.value })}
              placeholder="Enter activity requirements"
            />
          ) : (
            <div>
              <label className="text-sm font-medium text-muted-foreground">Requirements</label>
              <p className="text-foreground mt-1">{activity?.requirements}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityHeader;