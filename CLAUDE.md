# Project Name - AI Context Documentation

      **Project**: [Name and brief description]
      **Version**: [Current version]
      **Last Updated**: [Date]
      **Tech Stack**: [Primary technologies]

      ## Project Vision
      [2-3 paragraphs describing what this project does,
      why it exists, and what problems it solves]

      ## Architecture Overview
      [High-level architecture description with diagrams if applicable]

## Technology Stack

      ### Backend
      - **Runtime**: Node.js 22.x
      - **Framework**: Express 4.x
      - **Database**: PostgreSQL 16.x with Sequelize ORM
      - **Authentication**: JWT with refresh tokens
      - **API Style**: RESTful with OpenAPI 3.1 documentation

      ### Frontend
      - **Framework**: React 19 with TypeScript
      - **State Management**: Redux Toolkit
      - **Styling**: Tailwind CSS v4
      - **Build Tool**: Vite

      ### DevOps
      - **Hosting**: AWS (ECS + RDS)
      - **CI/CD**: GitHub Actions
      - **Observability**: Datadog
      - **Error Tracking**: Sentry

## Coding Standards & Conventions

      ### CRITICAL RULES
      1. **Never** use `any` type in TypeScript - always define proper types
      2. **Always** validate user input at API boundaries
      3. **Always** use parameterized queries - never string concatenation for SQL
      4. **Never** commit secrets or API keys
      5. **Always** write JSDoc comments for public functions

      ### File Naming
      - Components: PascalCase (UserProfile.tsx)
      - Utilities: camelCase (dateFormatter.js)
      - Constants: UPPER_SNAKE_CASE (API_ENDPOINTS.js)
      - Test files: [name].test.js

      ### Code Style
      - Use ESLint with project config (no overrides)
      - Prettier for formatting (config in .prettierrc)
      - Maximum file length: 300 lines
      - Maximum function length: 50 lines
      - Prefer functional components over class components (React)

## Architecture Patterns

      ### API Endpoint Pattern
      All API endpoints follow this structure:

      ```javascript
      // routes/users.js
      const express = require('express');
      const router = express.Router();
      const { UserController } = require('../controllers');
      const { authenticate, authorize, validate } = require('../middleware');
      const { userSchema } = require('../schemas');

      router.post('/users',
        authenticate,
        authorize('admin'),
        validate(userSchema),
        UserController.create
      );

      module.exports = router;
      ```

      ### Service Layer Pattern
      Business logic lives in services, not controllers:

      ```javascript
      // services/UserService.js
      class UserService {
        async createUser(userData) {
          // 1. Validate business rules
          // 2. Transform data
          // 3. Database operation
          // 4. Return result
        }
      }
      ```

## Common Development Tasks

      ### Adding a New API Endpoint
      1. Define schema in `/schemas/[resource].js`
      2. Create controller method in `/controllers/[Resource]Controller.js`
      3. Add route in `/routes/[resource].js`
      4. Write integration test in `/tests/integration/[resource].test.js`
      5. Update OpenAPI spec in `/docs/openapi.yaml`

      ### Database Migrations
      ```bash
      # Create migration
      npx sequelize-cli migration:generate --name add-users-table

      # Run migrations
      npm run migrate

      # Rollback last migration
      npm run migrate:undo
      ```

## Testing Requirements

      ### Unit Tests
      - Required for all services and utilities
      - Use Vitest or Jest with 80% coverage minimum
      - Mock external dependencies

      ### Integration Tests
      - Required for all API endpoints
      - Use Supertest with test database
      - Test authentication and authorization flows

      ### E2E Tests
      - Required for critical user flows
      - Use Playwright
      - Run in CI before deployment
