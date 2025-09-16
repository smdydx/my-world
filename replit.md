# Portfolio Web Application

## Overview

A modern full-stack portfolio web application showcasing a software developer's professional profile. The application features a responsive single-page design with sections for personal introduction, work experience, technical skills, projects, and contact functionality. Built with a React frontend and Express.js backend, the application demonstrates modern web development practices with smooth animations, interactive elements, and professional styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and component-based architecture
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Animations**: Framer Motion for smooth page transitions and interactive animations
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for type safety across the full stack
- **API Design**: RESTful endpoints with JSON responses and proper HTTP status codes
- **Storage**: In-memory storage implementation with interface-based design for easy database migration
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage Solutions
- **Current Implementation**: In-memory storage using JavaScript Maps for development and demonstration
- **Schema Definition**: Drizzle ORM with PostgreSQL dialect for future database migration
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Migration Ready**: Drizzle Kit configured for PostgreSQL database migrations

### Authentication and Authorization
- **Current State**: No authentication implemented - suitable for portfolio demonstration
- **Session Management**: Connect-pg-simple configured for PostgreSQL session storage when authentication is added
- **Future Considerations**: Ready for session-based or JWT authentication implementation

### Build and Development Tools
- **Build Tool**: Vite for fast development server and optimized production builds
- **Development**: Hot module replacement with TypeScript checking
- **Production**: Optimized bundling with code splitting and asset optimization
- **Deployment**: Single build command producing static frontend and bundled backend

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for Neon database integration
- **drizzle-orm** & **drizzle-kit**: Modern TypeScript ORM with migration support
- **@tanstack/react-query**: Server state management and caching

### UI and Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework with custom theming
- **framer-motion**: Production-ready motion library for React
- **class-variance-authority**: Type-safe utility for managing component variants

### Development and Build Tools
- **vite**: Next-generation frontend build tool
- **@vitejs/plugin-react**: React plugin for Vite
- **tsx**: TypeScript execution engine for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds

### Form and Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolver for popular schema libraries
- **zod**: TypeScript-first schema validation

### Additional Integrations
- **wouter**: Minimalist routing for React applications
- **date-fns**: Modern JavaScript date utility library
- **lucide-react**: Beautiful and consistent icon library