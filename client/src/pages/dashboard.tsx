import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import StatsCard from "@/components/stats-card";
import ServiceModal from "@/components/service-modal";
import NotificationsDropdown from "@/components/notifications-dropdown";
import { mockServices, mockAppointments, mockSchedule } from "@/lib/mock-data";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [services, setServices] = useState(mockServices);
  const [appointments, setAppointments] = useState(mockAppointments);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      setLocation("/");
    }
  }, [user, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleAddService = (serviceData: any) => {
    const newService = {
      id: String(services.length + 1),
      ...serviceData,
      duration: parseInt(serviceData.duration),
      price: parseInt(serviceData.price),
      status: "active"
    };
    setServices([...services, newService]);
  };

  const handleAppointmentAction = (appointmentId: string, action: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, status: action as any }
        : apt
    ));
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "bg-yellow-100 text-yellow-700",
      confirmed: "bg-green-100 text-green-700",
      completed: "bg-blue-100 text-blue-700",
      cancelled: "bg-red-100 text-red-700",
      active: "bg-green-100 text-green-700",
      draft: "bg-yellow-100 text-yellow-700"
    };
    return variants[status as keyof typeof variants] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="dashboard-page">
      {/* Dashboard Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-dashboard">Provider Dashboard</h1>
            <p className="text-muted-foreground" data-testid="text-welcome">Welcome back, {user.user_metadata?.name || user.email}</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <NotificationsDropdown />
            <Button onClick={() => setIsServiceModalOpen(true)} data-testid="button-new-service">
              <Plus className="w-4 h-4 mr-2" />
              New Service
            </Button>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Today's Appointments"
            value={8}
            icon="fa-calendar-day"
            testId="stats-today"
          />
          <StatsCard
            title="This Week"
            value={32}
            icon="fa-chart-line"
            iconColor="text-secondary"
            testId="stats-week"
          />
          <StatsCard
            title="Total Revenue"
            value="₱12,450"
            icon="fa-peso-sign"
            iconColor="text-green-600"
            testId="stats-revenue"
          />
          <StatsCard
            title="Active Services"
            value={services.filter(s => s.status === 'active').length}
            icon="fa-concierge-bell"
            iconColor="text-purple-600"
            testId="stats-services"
          />
        </div>
      </div>

      {/* Dashboard Tabs */}
      <Tabs defaultValue="services" className="space-y-6" data-testid="dashboard-tabs">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="services" data-testid="tab-services">Services</TabsTrigger>
          <TabsTrigger value="schedule" data-testid="tab-schedule">Schedule</TabsTrigger>
          <TabsTrigger value="appointments" data-testid="tab-appointments">Appointments</TabsTrigger>
        </TabsList>
        
        {/* Services Tab */}
        <TabsContent value="services" data-testid="content-services">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-foreground">My Services</h2>
                <Button onClick={() => setIsServiceModalOpen(true)} data-testid="button-add-service">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Button>
              </div>
              
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.id} className="border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors" data-testid={`service-${service.id}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground" data-testid={`service-name-${service.id}`}>{service.name}</h3>
                        <p className="text-sm text-muted-foreground" data-testid={`service-duration-${service.id}`}>Duration: {service.duration} minutes</p>
                        <p className="text-sm font-medium text-foreground mt-1" data-testid={`service-price-${service.id}`}>₱{service.price}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusBadge(service.status)} data-testid={`service-status-${service.id}`}>
                          {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                        </Badge>
                        <Button variant="ghost" size="sm" data-testid={`button-edit-service-${service.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" data-testid={`button-delete-service-${service.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Schedule Tab */}
        <TabsContent value="schedule" data-testid="content-schedule">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-foreground">Availability Schedule</h2>
                <Button variant="outline" data-testid="button-edit-schedule">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Schedule
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {mockSchedule.map((day, index) => (
                  <div key={index} className={`border border-border rounded-lg p-4 ${day.totalSlots === 0 ? 'bg-muted/10' : ''}`} data-testid={`schedule-day-${index}`}>
                    <h3 className={`font-medium mb-3 ${day.totalSlots === 0 ? 'text-muted-foreground' : 'text-foreground'}`} data-testid={`schedule-day-name-${index}`}>
                      {day.day}
                    </h3>
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground" data-testid={`schedule-hours-${index}`}>{day.hours}</div>
                      {day.totalSlots > 0 && (
                        <>
                          <Progress value={(day.bookedSlots / day.totalSlots) * 100} className="h-2" data-testid={`schedule-progress-${index}`} />
                          <div className="text-xs text-muted-foreground" data-testid={`schedule-slots-${index}`}>
                            {day.bookedSlots} of {day.totalSlots} slots booked
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Appointments Tab */}
        <TabsContent value="appointments" data-testid="content-appointments">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-foreground">Appointments</h2>
                <div className="flex space-x-2">
                  <Select defaultValue="all" data-testid="select-status-filter">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="today" data-testid="select-date-filter">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors" data-testid={`appointment-${appointment.id}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-foreground" data-testid={`appointment-client-${appointment.id}`}>{appointment.clientName}</h3>
                          <Badge className={getStatusBadge(appointment.status)} data-testid={`appointment-status-${appointment.id}`}>
                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground" data-testid={`appointment-service-${appointment.id}`}>{appointment.serviceName}</p>
                        <p className="text-sm text-muted-foreground" data-testid={`appointment-time-${appointment.id}`}>{appointment.date}, {appointment.time}</p>
                        <p className="text-sm text-muted-foreground" data-testid={`appointment-phone-${appointment.id}`}>📞 {appointment.clientPhone}</p>
                        {appointment.clientEmail && (
                          <p className="text-sm text-muted-foreground" data-testid={`appointment-email-${appointment.id}`}>✉️ {appointment.clientEmail}</p>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {appointment.status === "pending" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200"
                            onClick={() => handleAppointmentAction(appointment.id, "confirmed")}
                            data-testid={`button-confirm-${appointment.id}`}
                          >
                            Confirm
                          </Button>
                        )}
                        {appointment.status === "confirmed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200"
                            onClick={() => handleAppointmentAction(appointment.id, "completed")}
                            data-testid={`button-complete-${appointment.id}`}
                          >
                            Complete
                          </Button>
                        )}
                        {appointment.status === "completed" && (
                          <span className="text-sm text-green-600 font-medium" data-testid={`appointment-price-${appointment.id}`}>₱{appointment.price}</span>
                        )}
                        {appointment.status !== "completed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-red-100 text-red-700 hover:bg-red-200 border-red-200"
                            onClick={() => handleAppointmentAction(appointment.id, "cancelled")}
                            data-testid={`button-cancel-${appointment.id}`}
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Service Modal */}
      <ServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onSubmit={handleAddService}
      />
    </div>
  );
}
