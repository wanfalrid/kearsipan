// Authentication Service
// API Endpoints (untuk future backend):
// POST /api/auth/login
// POST /api/auth/logout
// GET /api/auth/me

import { mockUsers } from "../data/mockData";
import { storage } from "../utils/storage";
import { generateId } from "../utils/helpers";

const AuthService = {
  // Login
  async login(email, password) {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const user = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error("Email atau password salah");
    }

    if (!user.isActive) {
      throw new Error("Akun Anda tidak aktif");
    }

    // Generate fake token
    const token = `token_${generateId()}`;

    // Save to localStorage
    storage.setToken(token);
    storage.setUserData({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },

  // Logout
  logout() {
    storage.removeToken();
    storage.removeUserData();
  },

  // Get Current User
  getCurrentUser() {
    const token = storage.getToken();
    const user = storage.getUserData();

    if (!token || !user) {
      return null;
    }

    return user;
  },

  // Check if authenticated
  isAuthenticated() {
    return !!storage.getToken();
  },

  // Check if user is admin
  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === "admin";
  },
};

export default AuthService;
