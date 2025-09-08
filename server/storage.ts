import { type User, type InsertUser, type Service, type InsertService, type Appointment, type InsertAppointment, type Schedule, type InsertSchedule } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Services
  getService(id: string): Promise<Service | undefined>;
  getServicesByProvider(providerId: string): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, updates: Partial<Service>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
  
  // Appointments
  getAppointment(id: string): Promise<Appointment | undefined>;
  getAppointmentsByProvider(providerId: string): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, updates: Partial<Appointment>): Promise<Appointment | undefined>;
  
  // Schedules
  getSchedulesByProvider(providerId: string): Promise<Schedule[]>;
  createSchedule(schedule: InsertSchedule): Promise<Schedule>;
  updateSchedule(id: string, updates: Partial<Schedule>): Promise<Schedule | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private services: Map<string, Service>;
  private appointments: Map<string, Appointment>;
  private schedules: Map<string, Schedule>;

  constructor() {
    this.users = new Map();
    this.services = new Map();
    this.appointments = new Map();
    this.schedules = new Map();
    
    // Initialize with mock data
    this.initMockData();
  }

  private initMockData() {
    // Create mock provider
    const mockProvider: User = {
      id: "maria-santos",
      username: "maria.santos",
      email: "maria@example.com",
      password: "password123",
      role: "provider",
      name: "Maria Santos",
      profession: "Professional Hairdresser",
      bio: "Experienced hairdresser with over 8 years in the industry.",
      location: "Makati, Metro Manila",
      rating: 5,
      reviewCount: 127,
      isActive: true,
      createdAt: new Date()
    };
    this.users.set(mockProvider.id, mockProvider);

    // Create mock admin
    const mockAdmin: User = {
      id: "admin",
      username: "admin",
      email: "admin@hitsura.com",
      password: "admin123",
      role: "admin",
      name: "Admin User",
      profession: null,
      bio: null,
      location: null,
      rating: null,
      reviewCount: null,
      isActive: true,
      createdAt: new Date()
    };
    this.users.set(mockAdmin.id, mockAdmin);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      id,
      role: insertUser.role || "provider",
      profession: insertUser.profession || null,
      bio: insertUser.bio || null,
      location: insertUser.location || null,
      rating: null,
      reviewCount: null,
      isActive: true,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Services
  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async getServicesByProvider(providerId: string): Promise<Service[]> {
    return Array.from(this.services.values()).filter(
      service => service.providerId === providerId
    );
  }

  async createService(service: InsertService): Promise<Service> {
    const id = randomUUID();
    const newService: Service = {
      ...service,
      id,
      description: service.description || null,
      status: service.status || "active",
      createdAt: new Date()
    };
    this.services.set(id, newService);
    return newService;
  }

  async updateService(id: string, updates: Partial<Service>): Promise<Service | undefined> {
    const service = this.services.get(id);
    if (!service) return undefined;
    
    const updatedService = { ...service, ...updates };
    this.services.set(id, updatedService);
    return updatedService;
  }

  async deleteService(id: string): Promise<boolean> {
    return this.services.delete(id);
  }

  // Appointments
  async getAppointment(id: string): Promise<Appointment | undefined> {
    return this.appointments.get(id);
  }

  async getAppointmentsByProvider(providerId: string): Promise<Appointment[]> {
    return Array.from(this.appointments.values()).filter(
      appointment => appointment.providerId === providerId
    );
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const id = randomUUID();
    const newAppointment: Appointment = {
      ...appointment,
      id,
      status: appointment.status || "pending",
      clientEmail: appointment.clientEmail || null,
      specialRequests: appointment.specialRequests || null,
      createdAt: new Date()
    };
    this.appointments.set(id, newAppointment);
    return newAppointment;
  }

  async updateAppointment(id: string, updates: Partial<Appointment>): Promise<Appointment | undefined> {
    const appointment = this.appointments.get(id);
    if (!appointment) return undefined;
    
    const updatedAppointment = { ...appointment, ...updates };
    this.appointments.set(id, updatedAppointment);
    return updatedAppointment;
  }

  // Schedules
  async getSchedulesByProvider(providerId: string): Promise<Schedule[]> {
    return Array.from(this.schedules.values()).filter(
      schedule => schedule.providerId === providerId
    );
  }

  async createSchedule(schedule: InsertSchedule): Promise<Schedule> {
    const id = randomUUID();
    const newSchedule: Schedule = { 
      ...schedule, 
      id,
      isAvailable: schedule.isAvailable !== undefined ? schedule.isAvailable : true
    };
    this.schedules.set(id, newSchedule);
    return newSchedule;
  }

  async updateSchedule(id: string, updates: Partial<Schedule>): Promise<Schedule | undefined> {
    const schedule = this.schedules.get(id);
    if (!schedule) return undefined;
    
    const updatedSchedule = { ...schedule, ...updates };
    this.schedules.set(id, updatedSchedule);
    return updatedSchedule;
  }
}

// Choose storage implementation based on environment
let storageImpl: IStorage;
if (process.env.DATABASE_URL && process.env.DATABASE_URL.length > 0) {
  const { SupabaseStorage } = await import("./lib/supabase-storage");
  storageImpl = new SupabaseStorage();
} else {
  storageImpl = new MemStorage();
}

export const storage: IStorage = storageImpl;
