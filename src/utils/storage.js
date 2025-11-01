// Local Storage Utilities

const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  USER_DATA: "user_data",
  ARCHIVES: "archives_data",
  CLASSIFICATIONS: "classifications_data",
  USERS: "users_data",
};

export const storage = {
  // Auth
  getToken() {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },
  setToken(token) {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },
  removeToken() {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  // User Data
  getUserData() {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },
  setUserData(user) {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
  },
  removeUserData() {
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },

  // Archives
  getArchives() {
    const data = localStorage.getItem(STORAGE_KEYS.ARCHIVES);
    return data ? JSON.parse(data) : null;
  },
  setArchives(archives) {
    localStorage.setItem(STORAGE_KEYS.ARCHIVES, JSON.stringify(archives));
  },

  // Classifications
  getClassifications() {
    const data = localStorage.getItem(STORAGE_KEYS.CLASSIFICATIONS);
    return data ? JSON.parse(data) : null;
  },
  setClassifications(classifications) {
    localStorage.setItem(
      STORAGE_KEYS.CLASSIFICATIONS,
      JSON.stringify(classifications)
    );
  },

  // Users
  getUsers() {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : null;
  },
  setUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  // Clear all
  clearAll() {
    localStorage.clear();
  },
};
