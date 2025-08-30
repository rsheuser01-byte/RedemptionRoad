# Support Recovery Consultants LLC

## Overview

This is a full-stack web application for Support Recovery Consultants LLC, a recovery and mental health support organization. The application serves as a business website with a contact form system that allows visitors to submit inquiries and requests for support services. Built with React on the frontend and Express.js on the backend, it provides a professional platform for connecting people in need with recovery support services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA**: Built with React 18 using TypeScript and Vite for development/build tooling
- **UI Framework**: Implements shadcn/ui component library with Radix UI primitives for accessible components
- **Styling**: TailwindCSS with CSS custom properties for theming and dark mode support
- **State Management**: Uses TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod for validation and type safety
- **Routing**: Wouter for lightweight client-side routing
- **Mobile Responsive**: Custom mobile breakpoint hooks and responsive design patterns

### Backend Architecture
- **Express.js Server**: RESTful API with TypeScript support
- **In-Memory Storage**: Currently uses a memory-based storage implementation for development
- **Database Ready**: Configured for PostgreSQL with Drizzle ORM but currently using memory storage
- **API Design**: Simple REST endpoints for contact form submissions and admin retrieval
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Tools**: Hot reload with tsx, esbuild for production builds

### Data Storage Solutions
- **Current**: In-memory storage using Map data structures for development and testing
- **Production Ready**: Drizzle ORM configuration for PostgreSQL with Neon Database integration
- **Schema Design**: Type-safe database schemas using Drizzle with Zod validation
- **Migrations**: Drizzle Kit for database migrations and schema management

### Authentication and Authorization
- **Current State**: No authentication implemented yet
- **Prepared For**: Session-based authentication with connect-pg-simple for PostgreSQL session store
- **Contact Submissions**: Public endpoint for form submissions, admin endpoint for retrieval

### External Dependencies
- **Database**: Neon Database (PostgreSQL) integration ready via @neondatabase/serverless
- **UI Components**: Radix UI primitives for accessible component foundations
- **Styling**: TailwindCSS for utility-first styling approach
- **Development**: Replit integration with development banner and cartographer plugin
- **Form Validation**: Zod for runtime type checking and validation
- **Icons**: Lucide React for consistent iconography throughout the application