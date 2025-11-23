import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// In a real application, this would be a backend API
// For now, we'll simulate it with localStorage
const JWT_SECRET = 'dashy-secret-key-change-in-production';
const USERS_STORAGE_KEY = 'dashy_users';

function getUsers() {
  const users = localStorage.getItem(USERS_STORAGE_KEY);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export async function registerUser(email, password, name) {
  const users = getUsers();

  // Check if user already exists
  if (users.find(u => u.email === email)) {
    throw new Error('User already exists with this email');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = {
    id: Date.now().toString(),
    email,
    name,
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };

  users.push(user);
  saveUsers(users);

  // Generate token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return {
    user: userWithoutPassword,
    token
  };
}

export async function loginUser(email, password) {
  const users = getUsers();

  // Find user
  const user = users.find(u => u.email === email);
  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new Error('Invalid email or password');
  }

  // Generate token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return {
    user: userWithoutPassword,
    token
  };
}

export async function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const users = getUsers();
    const user = users.find(u => u.id === decoded.id);

    if (!user) {
      throw new Error('User not found');
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  } catch (error) {
    throw new Error('Invalid token');
  }
}

export function getUserById(userId) {
  const users = getUsers();
  const user = users.find(u => u.id === userId);
  if (!user) {
    throw new Error('User not found');
  }
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export function updateUser(userId, updates) {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    throw new Error('User not found');
  }

  users[userIndex] = {
    ...users[userIndex],
    ...updates,
    // Don't allow changing these fields
    id: users[userIndex].id,
    email: users[userIndex].email,
    createdAt: users[userIndex].createdAt
  };

  saveUsers(users);

  const { password: _, ...userWithoutPassword } = users[userIndex];
  return userWithoutPassword;
}
