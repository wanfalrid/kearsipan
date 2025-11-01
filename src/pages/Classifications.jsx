// Classifications Page

import { useState, useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import ClassificationService from "../services/classificationService";
import Modal from "../components/common/Modal";
import ConfirmModal from "../components/common/ConfirmModal";
import Badge from "../components/common/Badge";
import { useToast } from "../hooks/useToast";
import { useForm } from "../hooks/useForm";
import { validators } from "../utils/validators";
import Toast from "../components/common/Toast";
import "./Classifications.css";

const Classifications = () => {
  const [classifications, setClassifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formModal, setFormModal] = useState({
    isOpen: false,
    mode: "create",
    data: null,
  });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });

  const { toasts, success, error: showError, removeToast } = useToast();

  useEffect(() => {
    loadClassifications();
  }, []);

  const loadClassifications = async () => {
    try {
      setLoading(true);
      const data = await ClassificationService.getClassifications();
      setClassifications(data);
    } catch (err) {
      showError("Gagal memuat klasifikasi");
    } finally {
      setLoading(false);
    }
  };

  const openFormModal = (mode = "create", data = null) => {
    setFormModal({ isOpen: true, mode, data });
  };

  const closeFormModal = () => {
    setFormModal({ isOpen: false, mode: "create", data: null });
  };

  const handleDelete = async () => {
    try {
      await ClassificationService.deleteClassification(deleteModal.id);
      success("Klasifikasi berhasil dihapus");
      loadClassifications();
    } catch (err) {
      showError(err.message || "Gagal menghapus klasifikasi");
    }
  };

  return (
    <>
      <Toast toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: null })}
        onConfirm={handleDelete}
        title="Hapus Klasifikasi"
        message="Apakah Anda yakin ingin menghapus klasifikasi ini?"
        confirmText="Hapus"
        type="danger"
      />

      <ClassificationFormModal
        isOpen={formModal.isOpen}
        onClose={closeFormModal}
        mode={formModal.mode}
        data={formModal.data}
        onSuccess={() => {
          loadClassifications();
          closeFormModal();
        }}
        showToast={{ success, error: showError }}
      />

      <DashboardLayout>
        <div className="classifications-page">
          <div className="page-header">
            <div>
              <h1 className="page-title">Klasifikasi Arsip</h1>
              <p className="page-subtitle">Kelola klasifikasi arsip</p>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => openFormModal("create")}
            >
              ➕ Tambah Klasifikasi
            </button>
          </div>

          <div className="card">
            {loading ? (
              <div className="loading-container">Loading...</div>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Kode</th>
                      <th>Nama Klasifikasi</th>
                      <th>Uraian</th>
                      <th>Jenis Arsip</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classifications.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          style={{ textAlign: "center", padding: "40px" }}
                        >
                          Belum ada klasifikasi
                        </td>
                      </tr>
                    ) : (
                      classifications.map((cls) => (
                        <tr key={cls.id}>
                          <td className="font-mono font-bold">{cls.code}</td>
                          <td>{cls.name}</td>
                          <td>{cls.description}</td>
                          <td>
                            <Badge status={cls.archiveType}>
                              {cls.archiveType}
                            </Badge>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button
                                className="btn-action btn-edit"
                                title="Edit"
                                onClick={() => openFormModal("edit", cls)}
                              >
                                ✏️
                              </button>
                              <button
                                className="btn-action btn-delete"
                                title="Hapus"
                                onClick={() =>
                                  setDeleteModal({ isOpen: true, id: cls.id })
                                }
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

// Classification Form Modal Component
const ClassificationFormModal = ({
  isOpen,
  onClose,
  mode,
  data,
  onSuccess,
  showToast,
}) => {
  const initialValues = {
    code: data?.code || "",
    name: data?.name || "",
    description: data?.description || "",
    archiveType: data?.archiveType || "aktif",
  };

  const validationRules = {
    code: validators.required,
    name: validators.required,
    description: validators.required,
    archiveType: validators.required,
  };

  const { values, errors, handleChange, handleBlur, validate, reset } = useForm(
    initialValues,
    validationRules
  );

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && data) {
      reset();
    }
  }, [isOpen, data]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      showToast.error("Mohon lengkapi semua field");
      return;
    }

    setSubmitting(true);

    try {
      if (mode === "create") {
        await ClassificationService.createClassification(values);
        showToast.success("Klasifikasi berhasil ditambahkan");
      } else {
        await ClassificationService.updateClassification(data.id, values);
        showToast.success("Klasifikasi berhasil diperbarui");
      }
      onSuccess();
    } catch (err) {
      showToast.error(err.message || "Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "create" ? "Tambah Klasifikasi" : "Edit Klasifikasi"}
      size="medium"
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            Kode Klasifikasi <span className="required">*</span>
          </label>
          <input
            type="text"
            name="code"
            className={`form-input ${errors.code ? "error" : ""}`}
            placeholder="KLS-001"
            value={values.code}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={mode === "edit"}
          />
          {errors.code && <span className="error-message">{errors.code}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            Nama Klasifikasi <span className="required">*</span>
          </label>
          <input
            type="text"
            name="name"
            className={`form-input ${errors.name ? "error" : ""}`}
            placeholder="Nama klasifikasi"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            Uraian <span className="required">*</span>
          </label>
          <textarea
            name="description"
            className={`form-textarea ${errors.description ? "error" : ""}`}
            placeholder="Deskripsi klasifikasi"
            rows="3"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Jenis Arsip <span className="required">*</span>
          </label>
          <select
            name="archiveType"
            className="form-input"
            value={values.archiveType}
            onChange={handleChange}
          >
            <option value="aktif">Aktif</option>
            <option value="inaktif">Inaktif</option>
            <option value="usul-musnah">Usul Musnah</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Batal
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default Classifications;
