import { useState } from "react";
import { Bell } from "lucide-react";
import { mockNotifications } from "@/lib/mock-data";

interface NotificationsDropdownProps {
  className?: string;
}

export default function NotificationsDropdown({ className = "" }: NotificationsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <button
        className="p-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-notifications"
      >
        <Bell className="w-5 h-5 text-muted-foreground" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full"></span>
      </button>
      
      {/* Notifications Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50" data-testid="notifications-dropdown">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Notifications</h3>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {mockNotifications.map((notification, index) => (
              <div key={index} className="p-4 border-b border-border hover:bg-accent/50 cursor-pointer" data-testid={`notification-${index}`}>
                <div className="flex items-start space-x-3">
                  <div className={`w-2 h-2 ${notification.type === 'new' ? 'bg-secondary' : 'bg-primary'} rounded-full mt-2`}></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
