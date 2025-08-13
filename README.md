# Minimal Auth Example - Cookie Issue Demonstration

This is a minimal reproducible example demonstrating the issue with `getRequestHeaders()` not fetching all cookies in TanStack Start with Better Auth.

## The Issue

When using TanStack Start's `getRequestHeaders()` function in a server function, not all cookies are being passed through to the Better Auth client's `getSession()` method. Specifically, the `better-auth.session_token` cookie is not being included in the headers.

### Problem Location

In `apps/web/src/lib/auth-queries.ts`:

```typescript
const headers = getRequestHeaders();
// headers does not contain all cookies, missing better-auth.session_token

const session = await authClient.getSession({
  fetchOptions: {
    headers,
  }
});
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- pnpm or npm package manager
- Google OAuth credentials (optional, for Google Sign-In)

## Quick Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository (if not already done)
git clone <repository-url>
cd minimal-auth-example

# Install dependencies using pnpm (recommended) or npm
pnpm install
# or
npm install
```

### 2. Database Setup

Create a PostgreSQL database for the application:

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create database
CREATE DATABASE minimal_auth;

# Create user (optional, or use existing postgres user)
CREATE USER auth_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE minimal_auth TO auth_user;

# Exit psql
\q
```

### 3. Environment Configuration

Create environment files from templates:

```bash
# Copy environment templates
cp apps/api/.env.template apps/api/.env
cp apps/web/.env.template apps/web/.env
```

**Configure API environment** (`apps/api/.env`):
```env
# Database Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/minimal_auth

# Authentication Base URL
BETTER_AUTH_URL=http://localhost:8080

# Google OAuth (get from Google Cloud Console)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Server Port
PORT=8080

# Better Auth Secret (generate a secure 32+ character string)
BETTER_AUTH_SECRET=your-super-secret-key-that-is-at-least-32-characters-long-and-secure
```

**Configure Web environment** (`apps/web/.env`):
```env
# API Base URL
VITE_API_BASE_URL=http://localhost:8080
```

### 4. Database Schema Setup

Run database migrations to create the required tables:

```bash
# Navigate to API directory
cd apps/api

# Push schema to database (creates tables)
npm run db:push

# Optional: Open Drizzle Studio to view database
npm run db:studio
```

### 5. Start Development Servers

From the root directory, start both servers:

```bash
# Start both API and web servers concurrently
npm run dev
```

This starts:
- **API Server**: http://localhost:8080
- **Web App**: http://localhost:3000

**Alternative: Run servers separately**

```bash
# Terminal 1 - API Server
npm run dev:api

# Terminal 2 - Web App
npm run dev:web
```

## OAuth Setup (Optional)

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:8080/api/auth/callback/google`
5. Copy Client ID and Client Secret to `apps/api/.env`

## Testing the Issue

1. Open http://localhost:3000
2. Sign in using any authentication method
3. Check the browser console for debug logs
4. Notice that `getRequestHeaders()` does not include all cookies
5. The session fetch may fail due to missing authentication cookies

## Debug Points

1. **API Cookie Test**: Click "Test Cookies on API" button to see what cookies the API server receives
2. **Console Logs**: Check browser console for detailed header and cookie information
3. **Auth Flow**: The authentication flow shows how cookies are not properly passed through SSR

## Expected Behavior

`getRequestHeaders()` should include all cookies from the request, including authentication cookies like `better-auth.session_token`.

## Actual Behavior

`getRequestHeaders()` returns incomplete headers, missing critical authentication cookies needed for session validation.

## Potential Solutions

1. Use TanStack Start's cookie-specific functions (`getCookie()`, `parseCookies()`)
2. Manually construct cookie headers
3. Use Better Auth's React Start plugin (if available)
4. Implement custom header forwarding logic

## Related Issues

This appears to be related to how TanStack Start handles cookie forwarding in SSR contexts, particularly when making server-side fetch requests that need to include authentication credentials.