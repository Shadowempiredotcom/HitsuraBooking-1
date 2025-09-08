import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { authService } from "./lib/auth";
import { insertUserSchema, insertServiceSchema, insertAppointmentSchema, insertScheduleSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, name, username, profession, bio, location } = req.body;
      const result = await authService.signUp(email, password, {
        name,
        username,
        profession,
        bio,
        location
      });
      res.json({ user: result.user, session: result.session });
    } catch (error) {
      console.error('Signup error:', error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Signup failed" });
    }
  });

  app.post("/api/auth/signin", async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await authService.signIn(email, password);
      res.json({ user: result.user, session: result.session });
    } catch (error) {
      console.error('Signin error:', error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Signin failed" });
    }
  });

  app.post("/api/auth/signout", async (req, res) => {
    try {
      await authService.signOut();
      res.json({ message: "Signed out successfully" });
    } catch (error) {
      console.error('Signout error:', error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Signout failed" });
    }
  });

  app.get("/api/auth/user", async (req, res) => {
    try {
      const user = await authService.getCurrentUser();
      res.json({ user });
    } catch (error) {
      res.status(401).json({ message: "Not authenticated" });
    }
  });

  // Services routes
  app.get("/api/providers/:providerId/services", async (req, res) => {
    try {
      const { providerId } = req.params;
      const services = await storage.getServicesByProvider(providerId);
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.post("/api/providers/:providerId/services", async (req, res) => {
    try {
      const { providerId } = req.params;
      const serviceData = insertServiceSchema.parse({ ...req.body, providerId });
      const service = await storage.createService(serviceData);
      res.json(service);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid service data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create service" });
      }
    }
  });

  app.put("/api/services/:serviceId", async (req, res) => {
    try {
      const { serviceId } = req.params;
      const service = await storage.updateService(serviceId, req.body);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(500).json({ message: "Failed to update service" });
    }
  });

  app.delete("/api/services/:serviceId", async (req, res) => {
    try {
      const { serviceId } = req.params;
      const deleted = await storage.deleteService(serviceId);
      if (!deleted) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json({ message: "Service deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete service" });
    }
  });

  // Appointments routes
  app.get("/api/providers/:providerId/appointments", async (req, res) => {
    try {
      const { providerId } = req.params;
      const appointments = await storage.getAppointmentsByProvider(providerId);
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  app.post("/api/appointments", async (req, res) => {
    try {
      const appointmentData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(appointmentData);
      res.json(appointment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid appointment data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create appointment" });
      }
    }
  });

  app.put("/api/appointments/:appointmentId", async (req, res) => {
    try {
      const { appointmentId } = req.params;
      const appointment = await storage.updateAppointment(appointmentId, req.body);
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      res.json(appointment);
    } catch (error) {
      res.status(500).json({ message: "Failed to update appointment" });
    }
  });

  // Schedules routes
  app.get("/api/providers/:providerId/schedules", async (req, res) => {
    try {
      const { providerId } = req.params;
      const schedules = await storage.getSchedulesByProvider(providerId);
      res.json(schedules);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedules" });
    }
  });

  app.post("/api/providers/:providerId/schedules", async (req, res) => {
    try {
      const { providerId } = req.params;
      const scheduleData = insertScheduleSchema.parse({ ...req.body, providerId });
      const schedule = await storage.createSchedule(scheduleData);
      res.json(schedule);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid schedule data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create schedule" });
      }
    }
  });

  // Provider info routes
  app.get("/api/providers/:providerId", async (req, res) => {
    try {
      const { providerId } = req.params;
      const provider = await storage.getUser(providerId);
      if (!provider) {
        return res.status(404).json({ message: "Provider not found" });
      }
      res.json(provider);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch provider" });
    }
  });

  // Admin stats routes
  app.get("/api/admin/stats", async (req, res) => {
    try {
      // Mock admin stats for now
      const stats = {
        totalProviders: 247,
        totalBookings: 3421,
        platformRevenue: 342150,
        activeToday: 89
      };
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admin stats" });
    }
  });

  // Config endpoint for frontend
  app.get("/api/config", async (req, res) => {
    res.json({
      supabaseUrl: process.env.SUPABASE_URL || '',
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY || ''
    });
  });

  // Health check endpoint
  app.get("/api/health", async (_req, res) => {
    const health: any = {
      uptimeMs: process.uptime() * 1000,
      storage: storage.constructor.name,
      database: { configured: Boolean(process.env.DATABASE_URL), ok: false, error: null as null | string },
      supabase: { configured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY), ok: false, error: null as null | string },
    };

    // Test database if configured
    if (health.database.configured) {
      try {
        const { sql } = await import("drizzle-orm");
        const { db } = await import("./lib/database");
        await db.execute(sql`select 1`);
        health.database.ok = true;
      } catch (e: any) {
        health.database.error = e?.message || String(e);
      }
    }

    // Test supabase if configured
    try {
      const { isSupabaseConfigured, getSupabase } = await import("./lib/supabase");
      if (isSupabaseConfigured) {
        const supabase = getSupabase();
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        health.supabase.ok = true;
      }
    } catch (e: any) {
      health.supabase.error = e?.message || String(e);
    }

    res.json(health);
  });

  const httpServer = createServer(app);
  return httpServer;
}
