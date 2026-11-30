// This file can be replaced during build by using the 'build' target.
export const environment = {
  API_BASE_URL: '', // Set in environment.prod.ts for production
  CHAT_API_URL: 'http://localhost:8080/api/v1/agent', // Default for development - used when proxy not configured
} as const;

// Production environment - copy this to dist/environments/environment.prod.js.map or create environment.prod.ts
// For production, set CHAT_API_URL to your deployed API URL (e.g., https://api.example.com)