// Archive Service
// API Endpoints (untuk future backend):
// GET /api/archives?search=&classification=&status=&dateFrom=&dateTo=&page=&limit=
// GET /api/archives/:id
// POST /api/archives
// PUT /api/archives/:id
// DELETE /api/archives/:id

import { mockArchives } from "../data/mockData";
import { storage } from "../utils/storage";
import { generateId } from "../utils/helpers";

// Initialize data from localStorage or use mock data
const initializeArchives = () => {
  const stored = storage.getArchives();
  if (!stored) {
    storage.setArchives(mockArchives);
    return [...mockArchives];
  }
  return stored;
};

const ArchiveService = {
  // Get all archives with filters
  async getArchives(query = {}) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    let archives = initializeArchives();
    const {
      search,
      classificationId,
      status,
      dateFrom,
      dateTo,
      page = 1,
      limit = 10,
    } = query;

    // Filter by search
    if (search) {
      const searchLower = search.toLowerCase();
      archives = archives.filter(
        (arc) =>
          arc.archiveNumber.toLowerCase().includes(searchLower) ||
          arc.title.toLowerCase().includes(searchLower) ||
          arc.description.toLowerCase().includes(searchLower)
      );
    }

    // Filter by classification
    if (classificationId) {
      archives = archives.filter(
        (arc) => arc.classificationId === classificationId
      );
    }

    // Filter by status
    if (status) {
      archives = archives.filter((arc) => arc.status === status);
    }

    // Filter by date range
    if (dateFrom) {
      archives = archives.filter(
        (arc) => new Date(arc.archiveDate) >= new Date(dateFrom)
      );
    }
    if (dateTo) {
      archives = archives.filter(
        (arc) => new Date(arc.archiveDate) <= new Date(dateTo)
      );
    }

    // Sort by date descending
    archives.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Pagination
    const total = archives.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = archives.slice(start, end);

    return {
      data,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
    };
  },

  // Get archive by ID
  async getArchiveById(id) {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const archives = initializeArchives();
    const archive = archives.find((arc) => arc.id === id);

    if (!archive) {
      throw new Error("Arsip tidak ditemukan");
    }

    return archive;
  },

  // Create new archive
  async createArchive(data) {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const archives = initializeArchives();

    const newArchive = {
      id: `arc-${generateId()}`,
      ...data,
      createdAt: new Date().toISOString(),
      createdBy: storage.getUserData()?.id || "unknown",
    };

    archives.push(newArchive);
    storage.setArchives(archives);

    return newArchive;
  },

  // Update archive
  async updateArchive(id, data) {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const archives = initializeArchives();
    const index = archives.findIndex((arc) => arc.id === id);

    if (index === -1) {
      throw new Error("Arsip tidak ditemukan");
    }

    archives[index] = {
      ...archives[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    storage.setArchives(archives);
    return archives[index];
  },

  // Delete archive
  async deleteArchive(id) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const archives = initializeArchives();
    const filteredArchives = archives.filter((arc) => arc.id !== id);

    if (filteredArchives.length === archives.length) {
      throw new Error("Arsip tidak ditemukan");
    }

    storage.setArchives(filteredArchives);
    return { message: "Arsip berhasil dihapus" };
  },

  // Get statistics
  async getStatistics() {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const archives = initializeArchives();

    return {
      total: archives.length,
      aktif: archives.filter((arc) => arc.status === "aktif").length,
      inaktif: archives.filter((arc) => arc.status === "inaktif").length,
      usulMusnah: archives.filter((arc) => arc.status === "usul-musnah").length,
    };
  },

  // Get recent archives
  async getRecentArchives(limit = 5) {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const archives = initializeArchives();
    return archives
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  },
};

export default ArchiveService;
