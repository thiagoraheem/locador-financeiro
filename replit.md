# Financial Management System

## Overview

This is a full-stack financial management application built with React/TypeScript frontend and Express.js backend. The system is designed to handle financial transactions, accounts, and reporting for multi-company environments, with a focus on Brazilian financial operations (Portuguese interface, BRL currency).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite for development and build process
- **Theme System**: Dark/Light mode with theme provider and toggle
- **Responsive Design**: Mobile-first approach with responsive sidebar and optimized components

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (DatabaseStorage implementation)
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **API**: REST API endpoints under `/api` prefix
- **Development**: Hot reload with Vite integration in development mode
- **Data Layer**: Replaced in-memory storage with PostgreSQL for persistent data

## Key Components

### Database Schema
Based on the legacy LocadorContext financial system, the database includes:
- **Financial Transactions** (`financial_transactions`): Core transaction management
- **Companies** (`companies`): Multi-company support
- **Bank Accounts** (`bank_accounts`): Account management
- **Financial Categories** (`financial_categories`): Transaction categorization
- **Cost Centers** (`cost_centers`): Cost allocation
- **Chart of Accounts** (`chart_of_accounts`): Accounting structure
- **Payment Methods** (`payment_methods`): Payment processing
- **Payees** (`payees`): Vendor/customer management

### Frontend Pages
- **Dashboard**: KPI overview with charts and recent transactions
- **Account Statements** (`extratos`): Bank account transaction history
- **Financial Reports** (`relatorios`): Comprehensive financial reporting
- **Pending Transactions** (`transacoes-pendentes`): Outstanding payment tracking
- **Daily Entries** (`lancamentos-diarios`): Daily transaction management
- **Chart of Accounts** (`plano-contas`): Account structure management
- **Cost Centers** (`centros-custo`): Cost center administration

### API Endpoints
- **Dashboard**: `/api/dashboard/kpis`, `/api/dashboard/recent-transactions`
- **Transactions**: `/api/transactions` with filtering support
- **Accounts**: `/api/accounts` with statement generation
- **Master Data**: Companies, categories, cost centers, payment methods

## Data Flow

1. **Frontend** makes HTTP requests to Express backend
2. **Express server** processes requests and interacts with PostgreSQL via Drizzle ORM
3. **Database queries** are executed using Neon's serverless PostgreSQL
4. **Response data** is formatted and returned to frontend
5. **React Query** manages caching and state synchronization
6. **UI components** render data using shadcn/ui components

## External Dependencies

### Database
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database queries and migrations
- **Connection**: Via DATABASE_URL environment variable

### Frontend Libraries
- **Radix UI**: Accessible component primitives
- **Recharts**: Chart visualization library
- **Date-fns**: Date manipulation utilities
- **React Hook Form**: Form state management
- **Zod**: Schema validation

### Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Production bundling
- **TypeScript**: Type checking and compilation
- **PostCSS**: CSS processing with Tailwind

## Deployment Strategy

### Development
- **Frontend**: Vite dev server with HMR
- **Backend**: tsx for TypeScript execution with hot reload
- **Database**: Drizzle migrations via `db:push` command

### Production
- **Build Process**: 
  1. Frontend built with Vite to `dist/public`
  2. Backend compiled with ESBuild to `dist/index.js`
- **Deployment**: Single Node.js process serving both API and static files
- **Database**: Neon PostgreSQL with connection pooling

### Key Configuration
- **Environment Variables**: DATABASE_URL for database connection
- **Port Configuration**: Configurable via process.env.PORT
- **Static Files**: Served from `dist/public` in production
- **API Routing**: Express routes prefixed with `/api`

The system is designed for Brazilian financial operations with Portuguese language interface, BRL currency formatting, and integration patterns common in Brazilian business software. The architecture supports multi-company operations and provides comprehensive financial reporting capabilities.

### Recent Changes (January 2025)
- **Database Integration**: Implemented PostgreSQL database with Drizzle ORM, replacing in-memory storage
- **Mobile Optimization**: Added responsive design with mobile-first approach
- **Dark/Light Mode**: Implemented theme system with toggle functionality
- **Sample Data**: Populated database with realistic financial data including companies, transactions, accounts, and categories
- **UI Improvements**: Enhanced components with loading states, mobile-optimized layouts, and dark mode support