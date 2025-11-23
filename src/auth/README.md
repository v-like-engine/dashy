# Authentication System

## Overview
This module provides complete authentication functionality including user registration, login, session management, and protected routes.

## Components

### AuthProvider
Wraps the application to provide authentication context.

```jsx
import { AuthProvider } from './auth';

<AuthProvider>
  <App />
</AuthProvider>
```

### useAuth Hook
Access authentication state and methods anywhere in the app.

```jsx
import { useAuth } from './auth';

function MyComponent() {
  const { user, login, logout, register, isAuthenticated } = useAuth();

  // user: Current user object or null
  // login(email, password): Login function
  // register(email, password, name): Register function
  // logout(): Logout function
  // isAuthenticated: Boolean indicating if user is logged in
}
```

### AuthWrapper
Component that shows auth page when not logged in, and children when authenticated.

```jsx
import { AuthWrapper } from './auth';

<AuthWrapper>
  <MainApp />
</AuthWrapper>
```

## Demo Account
- **Email**: demo@dashy.com
- **Password**: demo123

The demo account is automatically created when the app loads.

## Storage
- Uses localStorage for storing users and JWT tokens
- In production, replace with actual backend API

## Security
- Passwords are hashed using bcryptjs
- JWT tokens expire after 7 days
- Tokens are verified on app load
