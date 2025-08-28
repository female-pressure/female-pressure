# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This project uses a custom `./dev` script for development tasks:

- `./dev` - Start the Next.js development server (equivalent to `yarn dev`)
- `./dev setup` - Initial setup of dev containers and dependencies
- `./dev check` - Run format check, linting, typecheck, and tests
- `./dev test [module]` - Run tests (optionally for a specific module)
- `./dev build` - Build the application for production
- `./dev fix` - Format code with prettier
- `./dev start/stop` - Start/stop docker containers
- `./dev seed [filename]` - Load database dump from production server
- `./dev psql` - Access PostgreSQL shell

### Direct yarn commands

- `yarn lint` - ESLint with TypeScript and React configs
- `yarn typecheck` - Next.js type generation + TypeScript checking
- `yarn test` - Jest tests with Next.js configuration
- `yarn test:watch` - Jest in watch mode
- `yarn format` - Format code with prettier
- `yarn check-format` - Check code formatting

## Architecture Overview

### Stack

- **Frontend**: Next.js 15 (App Router) with React 19, TypeScript, SCSS
- **Backend**: Next.js API routes with NextAuth.js authentication
- **Database**: PostgreSQL with custom models and triggers
- **Development**: Docker containers with direnv configuration

### Project Structure

#### Core Application (`src/app/`)

- **App Router**: Next.js 15 app directory structure
- **Authentication**: NextAuth.js with credentials provider and JWT sessions
- **Database Layer**: Custom PostgreSQL connection pool in `src/db/`
- **Models**: Separated by domain (auth, content, events, geo, members, search)
- **Components**: Organized by feature areas (header, footer, form, search, member, etc.)

#### Database Integration

- **Connection**: Environment-based configuration (PGHOST, PGUSER, PGDATABASE)
- **Models**: Located in `src/db/models/` with typed query functions
- **Custom Triggers**: Uses `update_members` function for data validation
- **Development**: Database dumps from production loaded via `./dev seed`

#### Authentication System

- **Provider**: NextAuth.js with custom credentials provider
- **Session Management**: JWT-based with custom user properties
- **Email Verification**: Custom flow with encrypted tokens
- **Member System**: Role-based access (member/admin status)

### Key Conventions

#### Styling

- **SCSS Modules**: Component-specific styles using CSS modules
- **Global Styles**: `global.scss` and component-specific module files
- **Typography**: Custom Gravity font loaded via next/font/local
- **Responsive**: Uses SCSS breakpoints and mixins

#### Component Architecture

- **Form Components**: Reusable form fields with validation
- **Search System**: Complex filtering with location and member search
- **Member Profile**: Comprehensive profile management and display
- **Map Integration**: AmCharts5 for interactive world map

#### Database Patterns

- **Typed Queries**: Custom `runQuery<T>` and `runUpdateQuery` functions
- **Model Separation**: Domain-specific models (memberModel, searchModel, etc.)
- **Validation**: Zod schemas for form and API validation
- **Error Handling**: Custom error types for authentication and database operations

### Development Environment

#### Docker Setup

- **Dev Containers**: Full development environment in Docker
- **Database**: Local PostgreSQL instance with production data dumps
- **Environment**: Managed via direnv with `.envrc` configuration

#### Testing

- **Framework**: Jest with Next.js testing configuration
- **Environment**: jsdom for React component testing
- **Path Aliases**: `@/` maps to `src/` directory

#### Code Quality

- **ESLint**: TypeScript, React, and Next.js rules with no-console enforcement
- **Prettier**: Code formatting
- **TypeScript**: Strict configuration with Next.js type generation

## Important Notes

- **Database Connection**: Uses PostgreSQL environment variables and .pgpass file
- **Email System**: Nodemailer integration for verification and password reset
- **Crypto**: Custom encryption utilities for sensitive data handling
- **File Structure**: Follows Next.js app directory conventions strictly
- **Legacy Redirects**: Comprehensive redirect mapping from old HTML structure
