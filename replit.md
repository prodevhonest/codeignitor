# Overview

This is a full-stack e-commerce wholesale application for United Wholesale Scotland, built with Express.js, React, and PostgreSQL. The application provides a B2B wholesale marketplace where trade customers can browse products, manage shopping carts, and place orders. It features Replit OAuth authentication, product catalog management, category browsing, and shopping cart functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend uses **React 18** with **TypeScript** in a single-page application (SPA) architecture. Key design decisions include:

- **State Management**: TanStack Query for server state management and caching, providing optimistic updates and automatic refetching
- **Routing**: Wouter for lightweight client-side routing with conditional route rendering based on authentication status
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Component Structure**: Modular component design with reusable UI components (Header, Navigation, ProductCard, etc.)
- **Authentication Flow**: Protected routes that redirect unauthenticated users to login, with loading states during auth checks

## Backend Architecture
The backend follows a **layered Express.js architecture** with clear separation of concerns:

- **Route Layer**: RESTful API endpoints in `server/routes.ts` handling HTTP requests and responses
- **Service Layer**: Business logic abstracted into a storage interface (`IStorage`) with database implementation
- **Data Access Layer**: Drizzle ORM for type-safe database operations with PostgreSQL
- **Middleware**: Authentication middleware, request logging, and error handling

The storage pattern allows for easy testing and potential database swapping while maintaining type safety throughout the application.

## Database Design
Uses **PostgreSQL** with **Drizzle ORM** for schema management:

- **User Management**: Users table with OAuth profile information (required for Replit Auth)
- **Product Catalog**: Categories and products with hierarchical relationships, pricing, and inventory tracking
- **Shopping Cart**: User-specific cart items with quantity management
- **Session Storage**: PostgreSQL-based session storage for authentication persistence

The schema uses UUIDs for primary keys and includes proper indexing for performance.

## Authentication & Authorization
Implements **Replit OAuth** with session-based authentication:

- **OAuth Flow**: OpenID Connect integration with Replit's identity provider
- **Session Management**: PostgreSQL-backed sessions with configurable TTL
- **Route Protection**: Middleware-based authentication checks for protected endpoints
- **Client-side Auth**: React hooks for authentication state management with automatic redirects

This approach provides secure, scalable authentication while integrating seamlessly with the Replit ecosystem.

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection optimized for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations and migrations
- **express**: Web application framework for the REST API server
- **@tanstack/react-query**: Server state management and caching for the React frontend

## Authentication & Security
- **passport**: Authentication middleware for Express
- **openid-client**: OpenID Connect client for Replit OAuth integration
- **express-session**: Session management middleware
- **connect-pg-simple**: PostgreSQL session store for persistent authentication

## UI & Styling
- **@radix-ui/react-***: Headless UI component primitives for accessibility and customization
- **tailwindcss**: Utility-first CSS framework for responsive design
- **class-variance-authority**: Type-safe variant-based component styling
- **lucide-react**: Icon library for consistent iconography

## Development & Build Tools
- **vite**: Fast build tool and development server with HMR
- **typescript**: Static type checking for enhanced developer experience
- **@replit/vite-plugin-runtime-error-modal**: Development error handling integration
- **tsx**: TypeScript execution for development server