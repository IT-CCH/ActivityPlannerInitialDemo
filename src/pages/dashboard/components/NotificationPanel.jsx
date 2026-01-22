import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications, onMarkAsRead, onMarkAllAsRead, onDismiss }) => {
  const [filter, setFilter] = useState('all'); // all, urgent, info, reminder

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'urgent':
        return 'AlertTriangle';
      case 'reminder':
        return 'Clock';
      case 'info':
        return 'Info';
      case 'success':
        return 'CheckCircle';
      default:
        return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'urgent':
        return 'text-red-600 bg-red-100';
      case 'reminder':
        return 'text-amber-600 bg-amber-100';
      case 'info':
        return 'text-blue-600 bg-blue-100';
      case 'success':
        return 'text-emerald-600 bg-emerald-100';
      default:
        return 'text-slate-600 bg-slate-100';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'all') return true;
    return notification?.type === filter;
  });

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  return (
    <div className="bg-card border border-border rounded-lg clinical-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Icon name="Bell" size={20} className="text-primary" />
              </div>
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </div>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
              <p className="text-sm text-muted-foreground">
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
              </p>
            </div>
          </div>
          
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              iconName="CheckCheck"
              onClick={onMarkAllAsRead}
            >
              Mark all read
            </Button>
          )}
        </div>
        
        {/* Filter tabs */}
        <div className="flex items-center space-x-1 mt-4">
          {['all', 'urgent', 'reminder', 'info']?.map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-clinical ${
                filter === filterType
                  ? 'bg-primary text-white' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {filterType?.charAt(0)?.toUpperCase() + filterType?.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications?.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredNotifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-4 hover:bg-muted/50 transition-clinical ${
                  !notification?.read ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 p-2 rounded-lg ${getNotificationColor(notification?.type)}`}>
                    <Icon name={getNotificationIcon(notification?.type)} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className={`text-sm font-medium ${!notification?.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification?.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification?.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {formatTimeAgo(notification?.timestamp)}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-1 ml-2">
                        {!notification?.read && (
                          <Button
                            variant="ghost"
                            size="xs"
                            iconName="Check"
                            onClick={() => onMarkAsRead(notification?.id)}
                          />
                        )}
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName="X"
                          onClick={() => onDismiss(notification?.id)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-2">No notifications</p>
            <p className="text-sm text-muted-foreground">
              {filter === 'all' ? 'All caught up!' : `No ${filter} notifications`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;