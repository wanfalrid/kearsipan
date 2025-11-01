// Classification Service
// API Endpoints (untuk future backend):
// GET /api/classifications
// GET /api/classifications/:id
// POST /api/classifications
// PUT /api/classifications/:id
// DELETE /api/classifications/:id

import { mockClassifications } from "../data/mockData";
import { storage } from "../utils/storage";
import { generateId } from "../utils/helpers";

// Initialize data from localStorage or use mock data
const initializeClassifications = () => {
  const stored = storage.getClassifications();
  if (!stored) {
    storage.setClassifications(mockClassifications);
    return [...mockClassifications];
  }
  return stored;
};

const ClassificationService = {
  // Get all classifications
  async getClassifications() {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const classifications = initializeClassifications();
    return classifications.sort((a, b) => a.code.localeCompare(b.code));
  },

  // Get classification by ID
  async getClassificationById(id) {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const classifications = initializeClassifications();
    const classification = classifications.find((cls) => cls.id === id);

    if (!classification) {
      throw new Error("Klasifikasi tidak ditemukan");
    }

    return classification;
  },

  // Create new classification
  async createClassification(data) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const classifications = initializeClassifications();

    // Check if code already exists
    const exists = classifications.some((cls) => cls.code === data.code);
    if (exists) {
      throw new Error("Kode klasifikasi sudah digunakan");
    }

    const newClassification = {
      id: `cls-${generateId()}`,
      ...data,
    };

    classifications.push(newClassification);
    storage.setClassifications(classifications);

    return newClassification;
  },

  // Update classification
  async updateClassification(id, data) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const classifications = initializeClassifications();
    const index = classifications.findIndex((cls) => cls.id === id);

    if (index === -1) {
      throw new Error("Klasifikasi tidak ditemukan");
    }

    // Check if code already exists in other records
    if (data.code && data.code !== classifications[index].code) {
      const exists = classifications.some(
        (cls) => cls.code === data.code && cls.id !== id
      );
      if (exists) {
        throw new Error("Kode klasifikasi sudah digunakan");
      }
    }

    classifications[index] = {
      ...classifications[index],
      ...data,
    };

    storage.setClassifications(classifications);
    return classifications[index];
  },

  // Delete classification
  async deleteClassification(id) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const classifications = initializeClassifications();
    const filteredClassifications = classifications.filter(
      (cls) => cls.id !== id
    );

    if (filteredClassifications.length === classifications.length) {
      throw new Error("Klasifikasi tidak ditemukan");
    }

    storage.setClassifications(filteredClassifications);
    return { message: "Klasifikasi berhasil dihapus" };
  },
};

export default ClassificationService;
