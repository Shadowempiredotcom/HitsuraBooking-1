import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Star, MapPin, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockProvider, mockServices, mockTimeSlots } from "@/lib/mock-data";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { format, addDays } from "date-fns";

export default function Booking() {
  const [, params] = useRoute("/booking/:providerId?");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const providerId = params?.providerId || "maria-santos";
  
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientForm, setClientForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    specialRequests: ""
  });

  // Fetch provider data
  const { data: provider, isLoading: providerLoading } = useQuery({
    queryKey: ['/api/providers', providerId],
  });

  // Fetch services
  const { data: services, isLoading: servicesLoading } = useQuery({
    queryKey: ['/api/providers', providerId, 'services'],
  });

  // Create appointment mutation
  const createAppointmentMutation = useMutation({
    mutationFn: (appointmentData: any) => apiRequest('/api/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    }),
    onSuccess: () => {
      toast({ title: "Success", description: "Appointment booked successfully!" });
      setLocation("/confirmation");
    },
    onError: (error) => {
      toast({ 
        title: "Error", 
        description: "Failed to book appointment",
        variant: "destructive" 
      });
    }
  });

  // Generate next 14 days for date selection
  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 14; i++) {
      const date = addDays(new Date(), i);
      dates.push({
        date: date,
        day: format(date, "d"),
        dayName: format(date, "EEE"),
        isWeekend: date.getDay() === 0 || date.getDay() === 6
      });
    }
    return dates;
  };

  const dates = generateDates();

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };

  const handleDateSelect = (dateStr: string) => {
    setSelectedDate(dateStr);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedDate || !selectedTime || !clientForm.fullName || !clientForm.phone) {
      toast({
        title: "Error",
        description: "Please fill in all required fields and select service, date, and time.",
        variant: "destructive"
      });
      return;
    }

    const selectedServiceData = (servicesData as any[])?.find((s: any) => s.id === selectedService);
    if (!selectedServiceData) {
      toast({
        title: "Error",
        description: "Selected service not found",
        variant: "destructive"
      });
      return;
    }

    // Create appointment date from selected date and time
    const appointmentDate = new Date(`2024-12-${selectedDate} ${selectedTime}:00`);
    
    const appointmentData = {
      providerId,
      serviceId: selectedService,
      clientName: clientForm.fullName,
      clientPhone: clientForm.phone,
      clientEmail: clientForm.email || null,
      specialRequests: clientForm.specialRequests || null,
      appointmentDate: appointmentDate.toISOString(),
      status: "pending"
    };

    createAppointmentMutation.mutate(appointmentData);
  };

  // Use fallback data for now until backend is properly connected
  const providerData = (provider && Object.keys(provider).length > 0) ? provider : mockProvider;
  const servicesData = (services && Array.isArray(services) && services.length > 0) 
    ? services 
    : mockServices.filter(s => s.status === 'active');
    
  const selectedServiceData = servicesData.find((s: any) => s.id === selectedService);

  // Show loading state
  if (providerLoading || servicesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin rounded-full h-8 w-8 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading provider information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="booking-page">
      {/* Provider Header */}
      <Card className="mb-8" data-testid="provider-header">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80"
              alt={`${(providerData as any)?.name} - ${(providerData as any)?.profession}`}
              className="w-20 h-20 rounded-full object-cover border-2 border-primary"
              data-testid="img-provider-avatar"
            />
            <div>
              <h1 className="text-2xl font-bold text-foreground" data-testid="text-provider-name">{(providerData as any)?.name}</h1>
              <p className="text-muted-foreground" data-testid="text-provider-profession">{(providerData as any)?.profession}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1 text-sm text-foreground" data-testid="text-provider-rating">{(providerData as any)?.rating || 5}</span>
                  <span className="text-sm text-muted-foreground ml-1" data-testid="text-provider-reviews">({(providerData as any)?.reviewCount || 0} reviews)</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm" data-testid="text-provider-location">{(providerData as any)?.location}</span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground" data-testid="text-provider-bio">{(providerData as any)?.bio}</p>
        </CardContent>
      </Card>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Service Selection */}
        <Card data-testid="card-service-selection">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Select a Service</h2>
            
            <div className="space-y-4">
              {(servicesData as any[])?.map((service: any) => (
                <div
                  key={service.id}
                  className={`border rounded-lg p-4 cursor-pointer hover:bg-accent/50 transition-colors ${
                    selectedService === service.id ? 'border-primary bg-accent/30' : 'border-border'
                  }`}
                  onClick={() => handleServiceSelect(service.id)}
                  data-testid={`service-option-${service.id}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground" data-testid={`service-option-name-${service.id}`}>{service.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1" data-testid={`service-option-description-${service.id}`}>{service.description}</p>
                      <p className="text-xs text-muted-foreground mt-2" data-testid={`service-option-duration-${service.id}`}>Duration: {service.duration} minutes</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground" data-testid={`service-option-price-${service.id}`}>₱{service.price}</p>
                      <div className={`w-4 h-4 border-2 rounded-full mt-2 ${
                        selectedService === service.id ? 'bg-primary border-primary' : 'border-border'
                      }`} data-testid={`service-option-radio-${service.id}`}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Date & Time Selection */}
        <Card data-testid="card-datetime-selection">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Choose Date & Time</h2>
            
            {/* Date Selector */}
            <div className="mb-6">
              <h3 className="font-medium text-foreground mb-3">Select Date</h3>
              <div className="grid grid-cols-7 gap-2">
                {dates.slice(0, 14).map((dateInfo, index) => (
                  <div key={index} className="text-center">
                    {index < 7 && (
                      <div className="text-xs text-muted-foreground mb-2">{dateInfo.dayName}</div>
                    )}
                    <button
                      className={`w-full p-2 rounded-lg text-sm transition-colors ${
                        dateInfo.isWeekend
                          ? 'text-muted-foreground bg-muted/20 cursor-not-allowed'
                          : selectedDate === dateInfo.day
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground cursor-pointer hover:bg-accent border border-border'
                      }`}
                      onClick={() => !dateInfo.isWeekend && handleDateSelect(dateInfo.day)}
                      disabled={dateInfo.isWeekend}
                      data-testid={`date-option-${index}`}
                    >
                      {dateInfo.day}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Time Slots */}
            <div className="mb-6">
              <h3 className="font-medium text-foreground mb-3">Available Times</h3>
              <div className="booking-grid">
                {mockTimeSlots.map((slot, index) => (
                  <button
                    key={index}
                    className={`time-slot px-3 py-2 border rounded-lg text-sm transition-all ${
                      !slot.available
                        ? 'border-border text-muted-foreground bg-muted/20 cursor-not-allowed'
                        : selectedTime === slot.time
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border text-foreground hover:bg-primary hover:text-primary-foreground'
                    }`}
                    onClick={() => slot.available && handleTimeSelect(slot.time)}
                    disabled={!slot.available}
                    data-testid={`time-slot-${index}`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Client Information Form */}
      <Card className="mt-8" data-testid="card-client-info">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Your Information</h2>
          
          <form onSubmit={handleBooking} className="space-y-6" data-testid="form-booking">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="full-name" className="block text-sm font-medium text-foreground mb-2">Full Name *</Label>
                <Input
                  id="full-name"
                  type="text"
                  placeholder="Juan Dela Cruz"
                  value={clientForm.fullName}
                  onChange={(e) => setClientForm({ ...clientForm, fullName: e.target.value })}
                  required
                  data-testid="input-full-name"
                />
              </div>
              
              <div>
                <Label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="09123456789"
                  value={clientForm.phone}
                  onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                  required
                  data-testid="input-phone"
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="juan@email.com"
                  value={clientForm.email}
                  onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="special-requests" className="block text-sm font-medium text-foreground mb-2">Special Requests</Label>
                <Input
                  id="special-requests"
                  type="text"
                  placeholder="Any special instructions..."
                  value={clientForm.specialRequests}
                  onChange={(e) => setClientForm({ ...clientForm, specialRequests: e.target.value })}
                  data-testid="input-special-requests"
                />
              </div>
            </div>
            
            {/* Booking Summary */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="bg-accent/50 rounded-lg p-4 mb-6" data-testid="booking-summary">
                <h3 className="font-medium text-foreground mb-3">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service:</span>
                    <span className="text-foreground" data-testid="summary-service">
                      {selectedServiceData?.name || "Select a service"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-foreground" data-testid="summary-date">
                      {selectedDate ? `December ${selectedDate}, 2024` : "Select a date"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="text-foreground" data-testid="summary-time">
                      {selectedTime || "Select a time"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="text-foreground" data-testid="summary-duration">
                      {selectedServiceData?.duration ? `${selectedServiceData.duration} minutes` : "-"}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border font-medium">
                    <span className="text-foreground">Total:</span>
                    <span className="text-foreground" data-testid="summary-price">
                      {selectedServiceData?.price ? `₱${selectedServiceData.price}` : "-"}
                    </span>
                  </div>
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="w-full text-lg py-4" 
                disabled={createAppointmentMutation.isPending}
                data-testid="button-book-appointment"
              >
                {createAppointmentMutation.isPending ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Booking...</>
                ) : (
                  "Book Appointment"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
