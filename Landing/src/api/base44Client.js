import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "692da82c9fa22a2f9f393a66", 
  requiresAuth: true // Ensure authentication is required for all operations
});
