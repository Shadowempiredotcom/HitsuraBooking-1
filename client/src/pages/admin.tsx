import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Download } from "lucide-react";
import StatsCard from "@/components/stats-card";
import { mockAdminStats, mockRecentProviders, mockRecentBookings } from "@/lib/mock-data";

export default function Admin() {
  const serviceCategories = [
    { name: "Beauty & Wellness", percentage: 85, color: "bg-primary" },
    { name: "Fitness & Health", percentage: 65, color: "bg-secondary" },
    { name: "Education & Tutoring", percentage: 45, color: "bg-green-500" },
    { name: "Professional Services", percentage: 30, color: "bg-purple-500" }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "bg-yellow-100 text-yellow-700",
      confirmed: "bg-green-100 text-green-700",
      completed: "bg-blue-100 text-blue-700",
      active: "bg-green-100 text-green-700"
    };
    return variants[status as keyof typeof variants] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="admin-page">
      {/* Admin Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-admin-dashboard">Admin Dashboard</h1>
            <p className="text-muted-foreground" data-testid="text-admin-subtitle">Platform overview and management</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <Select defaultValue="30days" data-testid="select-time-period">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="year">This year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" data-testid="button-export">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Providers"
          value={mockAdminStats.totalProviders}
          change="↑ 12% from last month"
          icon="fa-users"
          testId="stats-providers"
        />
        <StatsCard
          title="Total Bookings"
          value={mockAdminStats.totalBookings}
          change="↑ 8% from last month"
          icon="fa-calendar-check"
          iconColor="text-secondary"
          testId="stats-bookings"
        />
        <StatsCard
          title="Platform Revenue"
          value={`₱${mockAdminStats.platformRevenue.toLocaleString()}`}
          change="↑ 15% from last month"
          icon="fa-peso-sign"
          iconColor="text-green-600"
          testId="stats-revenue"
        />
        <StatsCard
          title="Active Today"
          value={mockAdminStats.activeToday}
          change="Providers online"
          icon="fa-chart-line"
          iconColor="text-blue-600"
          testId="stats-active"
        />
      </div>
      
      {/* Charts and Tables */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Booking Trends Chart */}
        <Card data-testid="card-booking-trends">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Booking Trends</h3>
            <div className="h-64 bg-accent/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <i className="fas fa-chart-area text-4xl text-muted-foreground mb-2"></i>
                <p className="text-muted-foreground" data-testid="text-chart-placeholder">Chart showing booking trends over time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Service Categories */}
        <Card data-testid="card-service-categories">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Popular Service Categories</h3>
            <div className="space-y-4">
              {serviceCategories.map((category, index) => (
                <div key={index} className="flex items-center justify-between" data-testid={`category-${index}`}>
                  <span className="text-foreground" data-testid={`category-name-${index}`}>{category.name}</span>
                  <div className="flex items-center space-x-2">
                    <Progress value={category.percentage} className="w-24 h-2" data-testid={`category-progress-${index}`} />
                    <span className="text-sm text-muted-foreground" data-testid={`category-percentage-${index}`}>{category.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Activity Tables */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Providers */}
        <Card data-testid="card-recent-providers">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-foreground">Recent Provider Registrations</h3>
              <a href="#" className="text-sm text-primary hover:underline" data-testid="link-view-all-providers">View all</a>
            </div>
            
            <div className="space-y-4">
              {mockRecentProviders.map((provider) => (
                <div key={provider.id} className="flex items-center space-x-3 p-3 hover:bg-accent/50 rounded-lg transition-colors" data-testid={`recent-provider-${provider.id}`}>
                  <img
                    src={provider.avatar}
                    alt={`${provider.name} - ${provider.profession}`}
                    className="w-10 h-10 rounded-full object-cover"
                    data-testid={`img-provider-${provider.id}`}
                  />
                  <div className="flex-1">
                    <p className="font-medium text-foreground" data-testid={`provider-name-${provider.id}`}>{provider.name}</p>
                    <p className="text-sm text-muted-foreground" data-testid={`provider-profession-${provider.id}`}>{provider.profession}</p>
                  </div>
                  <Badge className={getStatusBadge(provider.status)} data-testid={`provider-status-${provider.id}`}>
                    {provider.status.charAt(0).toUpperCase() + provider.status.slice(1)}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Recent Bookings */}
        <Card data-testid="card-recent-bookings">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-foreground">Recent Bookings</h3>
              <a href="#" className="text-sm text-primary hover:underline" data-testid="link-view-all-bookings">View all</a>
            </div>
            
            <div className="space-y-4">
              {mockRecentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 hover:bg-accent/50 rounded-lg transition-colors" data-testid={`recent-booking-${booking.id}`}>
                  <div>
                    <p className="font-medium text-foreground" data-testid={`booking-service-${booking.id}`}>{booking.serviceName}</p>
                    <p className="text-sm text-muted-foreground" data-testid={`booking-participants-${booking.id}`}>{booking.provider} → {booking.client}</p>
                    <p className="text-xs text-muted-foreground" data-testid={`booking-time-${booking.id}`}>{booking.time}</p>
                  </div>
                  <Badge className={getStatusBadge(booking.status)} data-testid={`booking-status-${booking.id}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
