// User Service
// API Endpoints (untuk future backend):
// GET /api/users
// GET /api/users/:id
// POST /api/users
// PUT /api/users/:id
// DELETE /api/users/:id

import { mockUsers } from "../data/mockData";
import { storage } from "../utils/storage";
import { generateId } from "../utils/helpers";

// Initialize data from localStorage or use mock data
const initializeUsers = () => {
  const stored = storage.getUsers();
  if (!stored) {
    storage.setUsers(mockUsers);
    return [...mockUsers];
  }
  return stored;
};

const UserService = {
  // Get all users
  async getUsers() {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const users = initializeUsers();
    // Don't return passwords
    return users.map(({ password, ...user }) => user);
  },

  // Get user by ID
  async getUserById(id) {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const users = initializeUsers();
    const user = users.find((u) => u.id === id);

    if (!user) {
      throw new Error("User tidak ditemukan");
    }

    // Don't return password
    const { password, ...userData } = user;
    return userData;
  },

  // Create new user
  async createUser(data) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = initializeUsers();

    // Check if email already exists
    const exists = users.some((u) => u.email === data.email);
    if (exists) {
      throw new Error("Email sudah terdaftar");
    }

    const newUser = {
      id: `user-${generateId()}`,
      ...data,
      isActive: true,
    };

    users.push(newUser);
    storage.setUsers(users);

    // Don't return password
    const { password, ...userData } = newUser;
    return userData;
  },

  // Update user
  async updateUser(id, data) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = initializeUsers();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new Error("User tidak ditemukan");
    }

    // Check if email already exists in other records
    if (data.email && data.email !== users[index].email) {
      const exists = users.some((u) => u.email === data.email && u.id !== id);
      if (exists) {
        throw new Error("Email sudah terdaftar");
      }
    }

    users[index] = {
      ...users[index],
      ...data,
    };

    storage.setUsers(users);

    // Don't return password
    const { password, ...userData } = users[index];
    return userData;
  },

  // Delete user
  async deleteUser(id) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = initializeUsers();

    // Prevent deleting yourself
    const currentUser = storage.getUserData();
    if (currentUser && currentUser.id === id) {
      throw new Error("Anda tidak dapat menghapus akun Anda sendiri");
    }

    const filteredUsers = users.filter((u) => u.id !== id);

    if (filteredUsers.length === users.length) {
      throw new Error("User tidak ditemukan");
    }

    storage.setUsers(filteredUsers);
    return { message: "User berhasil dihapus" };
  },

  // Toggle user active status
  async toggleUserStatus(id) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = initializeUsers();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new Error("User tidak ditemukan");
    }

    users[index].isActive = !users[index].isActive;
    storage.setUsers(users);

    const { password, ...userData } = users[index];
    return userData;
  },
};

export default UserService;
