# Splash Time Pool Service - Replit Documentation

## Overview

This project is a modern single-page website for Splash Time Pool Service, a professional pool cleaning and maintenance company based in Westminster, Maryland. The application is built as a full-stack TypeScript solution with a React frontend and Express backend, designed to showcase the company's services and capture customer inquiries through a contact form.

The site features a clean, professional design with a water-themed aesthetic that emphasizes trust and reliability. It includes sections for company information, service offerings, and customer contact, all optimized for both desktop and mobile experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Utilizes shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for consistent theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and API communication
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with focused endpoints for contact form submission
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Development**: Hot module replacement with Vite integration for seamless development experience

### Data Storage
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database interactions
- **Schema**: Simple schema with users table (for future admin functionality) and contact_messages table for customer inquiries
- **Migrations**: Drizzle Kit for database schema management and migrations

### Design System
- **Component Library**: Comprehensive UI component system based on shadcn/ui
- **Typography**: Poppins font family for modern, clean readability
- **Color Scheme**: Water-themed palette with deep ocean blues, crystal blues, and aqua accents
- **Responsive Design**: Mobile-first approach with breakpoints at 640px (sm) and 1024px (lg)
- **Visual Hierarchy**: Structured layout with hero section, about, services, and contact sections

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL database for storing contact messages and user data
- **Environment Variable**: DATABASE_URL for database connection configuration

### Fonts and Assets
- **Google Fonts**: Poppins font family loaded via CDN for typography
- **Additional Fonts**: Architects Daughter, DM Sans, Fira Code, and Geist Mono loaded for potential future use
- **Hero Image**: Custom pool photography stored in attached_assets directory

### Development Tools
- **Replit Integration**: Configured with Replit-specific Vite plugins for development environment
- **PostCSS**: Configured with Tailwind CSS and Autoprefixer for CSS processing
- **Development Banner**: Replit development banner for non-production environments

### UI Component Dependencies
- **Radix UI**: Comprehensive set of unstyled, accessible UI components
- **Lucide React**: Icon library for consistent iconography throughout the application
- **Class Variance Authority**: Utility for creating variant-based component APIs
- **Embla Carousel**: Carousel component library for potential future image galleries
- **React Day Picker**: Date picker component for potential future scheduling features

### Validation and Forms
- **Zod**: Runtime type validation for form data and API responses
- **React Hook Form**: Form state management and validation integration
- **Hookform Resolvers**: Bridge between React Hook Form and Zod validation

The application follows modern web development best practices with a focus on type safety, accessibility, and responsive design. The architecture supports easy scaling and maintenance while providing a solid foundation for future enhancements such as admin panels, appointment scheduling, or customer portals.