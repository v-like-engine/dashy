import { registerUser } from './authService';

/**
 * Initialize demo account if it doesn't exist
 */
export async function setupDemoAccount() {
  try {
    // Try to register the demo account
    await registerUser('demo@dashy.com', 'demo123', 'Demo User');
    console.log('Demo account created successfully');
  } catch (error) {
    // If user already exists, that's fine
    if (error.message.includes('already exists')) {
      console.log('Demo account already exists');
    } else {
      console.error('Error setting up demo account:', error);
    }
  }
}

// Auto-setup demo account when the module is loaded
if (typeof window !== 'undefined') {
  // Run after a short delay to ensure localStorage is ready
  setTimeout(() => {
    setupDemoAccount();
  }, 100);
}
