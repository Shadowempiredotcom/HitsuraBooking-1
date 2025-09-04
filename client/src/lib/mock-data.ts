export const mockProvider = {
  id: "maria-santos",
  name: "Maria Santos",
  profession: "Professional Hairdresser",
  bio: "Experienced hairdresser with over 8 years in the industry. Specializing in cuts, color treatments, and styling. Licensed and certified professional committed to making you look and feel your best.",
  location: "Makati, Metro Manila",
  rating: 4.9,
  reviewCount: 127,
  avatar: "https://pixabay.com/get/geec32a480252cea4769dedc6c8bcca1eebf793ab4a0bcda86bd4f38e3af1abd13584b162d9bb997119ee42700427e9e0edbdd2e9ffb4826212087ac3ca3e09e7_1280.jpg"
};

export const mockServices = [
  {
    id: "1",
    name: "Hair Cut & Style",
    description: "Professional cut and styling to enhance your look",
    duration: 45,
    price: 350,
    status: "active"
  },
  {
    id: "2",
    name: "Hair Color Treatment",
    description: "Full color treatment with premium products",
    duration: 120,
    price: 1200,
    status: "active"
  },
  {
    id: "3",
    name: "Deep Conditioning",
    description: "Nourishing treatment for healthy, shiny hair",
    duration: 30,
    price: 250,
    status: "draft"
  }
];

export const mockAppointments = [
  {
    id: "1",
    clientName: "Sarah Lee",
    clientPhone: "09123456789",
    clientEmail: null,
    serviceName: "Hair Cut & Style",
    date: "Today",
    time: "2:00 PM - 2:45 PM",
    status: "pending",
    price: 350
  },
  {
    id: "2",
    clientName: "Mike Torres",
    clientPhone: "09876543210",
    clientEmail: "mike@email.com",
    serviceName: "Hair Color Treatment",
    date: "Tomorrow",
    time: "10:00 AM - 12:00 PM",
    status: "confirmed",
    price: 1200
  },
  {
    id: "3",
    clientName: "Ana Cruz",
    clientPhone: "09555666777",
    clientEmail: null,
    serviceName: "Deep Conditioning",
    date: "Yesterday",
    time: "3:00 PM - 3:30 PM",
    status: "completed",
    price: 250
  }
];

export const mockSchedule = [
  { day: "Monday", hours: "9:00 AM - 5:00 PM", bookedSlots: 6, totalSlots: 8 },
  { day: "Tuesday", hours: "9:00 AM - 5:00 PM", bookedSlots: 4, totalSlots: 8 },
  { day: "Wednesday", hours: "9:00 AM - 5:00 PM", bookedSlots: 7, totalSlots: 8 },
  { day: "Thursday", hours: "9:00 AM - 5:00 PM", bookedSlots: 2, totalSlots: 8 },
  { day: "Friday", hours: "9:00 AM - 5:00 PM", bookedSlots: 8, totalSlots: 8 },
  { day: "Saturday", hours: "Closed", bookedSlots: 0, totalSlots: 0 },
  { day: "Sunday", hours: "Closed", bookedSlots: 0, totalSlots: 0 }
];

export const mockNotifications = [
  {
    title: "New booking request",
    message: "Sarah Lee - Hair Cut (Tomorrow 2:00 PM)",
    time: "5 minutes ago",
    type: "new"
  },
  {
    title: "Booking confirmed",
    message: "Mike Torres - Hair Color (Friday 10:00 AM)",
    time: "1 hour ago",
    type: "confirmed"
  }
];

export const mockTimeSlots = [
  { time: "9:00 AM", available: true },
  { time: "9:30 AM", available: true },
  { time: "10:00 AM", available: true },
  { time: "10:30 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "11:30 AM", available: true },
  { time: "1:00 PM", available: true },
  { time: "1:30 PM", available: true },
  { time: "2:00 PM", available: true },
  { time: "2:30 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "3:30 PM", available: true }
];

export const mockAdminStats = {
  totalProviders: 247,
  totalBookings: 3421,
  platformRevenue: 342150,
  activeToday: 89
};

export const mockRecentProviders = [
  {
    id: "1",
    name: "Carlos Mendez",
    profession: "Fitness Trainer",
    avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
    status: "active"
  },
  {
    id: "2",
    name: "Ana Reyes",
    profession: "Massage Therapist",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
    status: "pending"
  },
  {
    id: "3",
    name: "Roberto Silva",
    profession: "Math Tutor",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
    status: "active"
  }
];

export const mockRecentBookings = [
  {
    id: "1",
    serviceName: "Hair Cut & Style",
    provider: "Maria Santos",
    client: "Sarah Lee",
    time: "2 minutes ago",
    status: "confirmed"
  },
  {
    id: "2",
    serviceName: "Personal Training",
    provider: "Carlos Mendez",
    client: "Mike Torres",
    time: "15 minutes ago",
    status: "pending"
  },
  {
    id: "3",
    serviceName: "Math Tutoring",
    provider: "Roberto Silva",
    client: "Lisa Cruz",
    time: "1 hour ago",
    status: "completed"
  }
];
