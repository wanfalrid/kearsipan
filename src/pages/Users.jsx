// Users Page (Admin Only)

import { useState, useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import UserService from "../services/userService";
import Modal from "../components/common/Modal";
import ConfirmModal from "../components/common/ConfirmModal";
import Badge from "../components/common/Badge";
import { useToast } from "../hooks/useToast";
import { useForm } from "../hooks/useForm";
import { validators } from "../utils/validators";
import Toast from "../components/common/Toast";
import "./Users.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formModal, setFormModal] = useState({
    isOpen: false,
    mode: "create",
    data: null,
  });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });

  const { toasts, success, error: showError, removeToast } = useToast();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await UserService.getUsers();
      setUsers(data);
    } catch (err) {
      showError("Gagal memuat data user");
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
      await UserService.deleteUser(deleteModal.id);
      success("User berhasil dihapus");
      loadUsers();
    } catch (err) {
      showError(err.message || "Gagal menghapus user");
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await UserService.toggleUserStatus(id);
      success("Status user berhasil diubah");
      loadUsers();
    } catch (err) {
      showError(err.message || "Gagal mengubah status user");
    }
  };

  return (
    <>
      <Toast toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: null })}
        onConfirm={handleDelete}
        title="Hapus User"
        message="Apakah Anda yakin ingin menghapus user ini?"
        confirmText="Hapus"
        type="danger"
      />

      <UserFormModal
        isOpen={formModal.isOpen}
        onClose={closeFormModal}
        mode={formModal.mode}
        data={formModal.data}
        onSuccess={() => {
          loadUsers();
          closeFormModal();
        }}
        showToast={{ success, error: showError }}
      />

      <DashboardLayout>
        <div className="users-page">
          <div className="page-header">
            <div>
              <h1 className="page-title">Manajemen User</h1>
              <p className="page-subtitle">Kelola user sistem</p>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => openFormModal("create")}
            >
              ➕ Tambah User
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
                      <th>Nama</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          style={{ textAlign: "center", padding: "40px" }}
                        >
                          Belum ada user
                        </td>
                      </tr>
                    ) : (
                      users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>
                            <Badge status={user.role}>{user.role}</Badge>
                          </td>
                          <td>
                            <Badge status={user.isActive ? "aktif" : "inaktif"}>
                              {user.isActive ? "Aktif" : "Nonaktif"}
                            </Badge>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button
                                className="btn-action btn-edit"
                                title="Edit"
                                onClick={() => openFormModal("edit", user)}
                              >
                                ✏️
                              </button>
                              <button
                                className={`btn-action ${
                                  user.isActive ? "btn-warning" : "btn-success"
                                }`}
                                title={
                                  user.isActive ? "Nonaktifkan" : "Aktifkan"
                                }
                                onClick={() => handleToggleStatus(user.id)}
                              >
                                {user.isActive ? "⏸️" : "▶️"}
                              </button>
                              <button
                                className="btn-action btn-delete"
                                title="Hapus"
                                onClick={() =>
                                  setDeleteModal({ isOpen: true, id: user.id })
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

// User Form Modal Component
const UserFormModal = ({
  isOpen,
  onClose,
  mode,
  data,
  onSuccess,
  showToast,
}) => {
  const initialValues = {
    name: data?.name || "",
    email: data?.email || "",
    password: "",
    role: data?.role || "staff",
  };

  const validationRules = {
    name: validators.required,
    email: validators.email,
    password: mode === "create" ? validators.minLength(6) : null,
    role: validators.required,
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
      showToast.error("Mohon lengkapi semua field dengan benar");
      return;
    }

    setSubmitting(true);

    try {
      const payload = { ...values };
      if (mode === "edit" && !payload.password) {
        delete payload.password;
      }

      if (mode === "create") {
        await UserService.createUser(payload);
        showToast.success("User berhasil ditambahkan");
      } else {
        await UserService.updateUser(data.id, payload);
        showToast.success("User berhasil diperbarui");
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
      title={mode === "create" ? "Tambah User" : "Edit User"}
      size="medium"
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            Nama <span className="required">*</span>
          </label>
          <input
            type="text"
            name="name"
            className={`form-input ${errors.name ? "error" : ""}`}
            placeholder="Nama lengkap"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            Email <span className="required">*</span>
          </label>
          <input
            type="email"
            name="email"
            className={`form-input ${errors.email ? "error" : ""}`}
            placeholder="email@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={mode === "edit"}
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Password {mode === "create" && <span className="required">*</span>}
            {mode === "edit" && (
              <span className="text-sm text-muted">
                {" "}
                (Kosongkan jika tidak ingin mengubah)
              </span>
            )}
          </label>
          <input
            type="password"
            name="password"
            className={`form-input ${errors.password ? "error" : ""}`}
            placeholder={
              mode === "create" ? "Min. 6 karakter" : "Masukkan password baru"
            }
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Role <span className="required">*</span>
          </label>
          <select
            name="role"
            className="form-input"
            value={values.role}
            onChange={handleChange}
          >
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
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

export default Users;
