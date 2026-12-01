# AGENTS.md - AI Coding Agent Instructions

      ## Project Overview
      This is a React + Node.js e-commerce platform.
      - Frontend: React 19 + TypeScript + Tailwind
      - Backend: Express + PostgreSQL
      - Authentication: JWT with refresh tokens

      ## Quick Setup
      ```bash
      npm install
      cp .env.example .env
      npm run db:migrate
      npm run dev
      ```

      ## Build Commands
      - Development: `npm run dev`
      - Production build: `npm run build`
      - Tests: `npm test` (run before committing)
      - Linting: `npm run lint` (must pass with 0 errors)

      ## Testing Requirements
      - All new features require unit tests
      - API endpoints require integration tests
      - Coverage must stay above 80%

      ## Security Rules
      - NEVER commit API keys or secrets
      - Always validate user input at API boundaries
      - Use parameterized queries only
      - Authentication required for all /api/* routes except /api/auth/*
