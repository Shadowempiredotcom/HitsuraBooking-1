# Overview

Hitsura is a service booking platform built with React and Express.js that connects service providers with clients. The application allows providers to manage their services, schedules, and appointments through a dashboard interface, while clients can browse and book services through a streamlined booking flow. The platform features a responsive design using shadcn/ui components and Tailwind CSS for styling.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Data Storage**: In-memory storage implementation with interfaces for future database integration
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reload with Vite middleware integration

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Strongly typed schema definitions with Zod validation
- **Tables**: Users (providers), Services, Appointments, and Schedules
- **Relations**: Foreign key relationships between providers, services, and appointments

## Authentication & Authorization
- **Current Implementation**: Mock authentication for development
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)
- **Role-based Access**: Provider and admin roles defined in user schema

## Development & Build Process
- **Development**: Concurrent client and server development with hot reload
- **Build**: Separate frontend (Vite) and backend (esbuild) builds
- **Type Safety**: Shared TypeScript types between client and server
- **Code Quality**: TypeScript strict mode with comprehensive type checking

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database (@neondatabase/serverless)
- **Drizzle Kit**: Database migration and schema management tool

## UI & Styling
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Web fonts (Inter, DM Sans, Fira Code, Geist Mono)

## State Management & Data Fetching
- **TanStack Query**: Server state synchronization and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema parsing

## Development Tools
- **Vite**: Frontend build tool and development server
- **esbuild**: Backend bundling for production
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx & class-variance-authority**: Conditional CSS class management
- **nanoid**: Unique ID generation for entities