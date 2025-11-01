// New Archive Page

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import ArchiveService from "../services/archiveService";
import ClassificationService from "../services/classificationService";
import { useToast } from "../hooks/useToast";
import { useForm } from "../hooks/useForm";
import { validators } from "../utils/validators";
import Toast from "../components/common/Toast";
import "./ArchiveForm.css";

const NewArchive = () => {
  const [classifications, setClassifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const { toasts, success, error: showError, removeToast } = useToast();
  const navigate = useNavigate();

  const initialValues = {
    archiveNumber: "",
    title: "",
    description: "",
    classificationId: "",
    originUnit: "",
    archiveDate: new Date().toISOString().split("T")[0],
    status: "aktif",
    file: null,
  };

  const validationRules = {
    archiveNumber: validators.required,
    title: validators.required,
    classificationId: validators.required,
    originUnit: validators.required,
    archiveDate: validators.required,
    status: validators.required,
    file: [validators.fileSize(10)],
  };

  const { values, errors, handleChange, handleBlur, validate, setFieldValue } =
    useForm(initialValues, validationRules);

  useEffect(() => {
    loadClassifications();
  }, []);

  const loadClassifications = async () => {
    try {
      const data = await ClassificationService.getClassifications();
      setClassifications(data);
    } catch (err) {
      showError("Gagal memuat klasifikasi");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFieldValue("file", file);
      setFileName(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      showError("Mohon lengkapi semua field yang wajib diisi");
      return;
    }

    setLoading(true);

    try {
      // Simulate file upload - in real app, you'd upload to server first
      const fileUrl = values.file ? `/uploads/${values.file.name}` : "";

      await ArchiveService.createArchive({
        archiveNumber: values.archiveNumber,
        title: values.title,
        description: values.description,
        classificationId: values.classificationId,
        originUnit: values.originUnit,
        archiveDate: values.archiveDate,
        status: values.status,
        fileUrl,
      });

      success("Arsip berhasil ditambahkan");
      setTimeout(() => {
        navigate("/archives");
      }, 1000);
    } catch (err) {
      showError(err.message || "Gagal menambahkan arsip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toast toasts={toasts} onRemove={removeToast} />

      <DashboardLayout>
        <div className="archive-form-page">
          <div className="page-header">
            <h1 className="page-title">Tambah Arsip Baru</h1>
            <p className="page-subtitle">
              Lengkapi form di bawah untuk menambahkan arsip
            </p>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} className="archive-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    No. Arsip <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="archiveNumber"
                    className={`form-input ${
                      errors.archiveNumber ? "error" : ""
                    }`}
                    placeholder="ARSIP/001/2025"
                    value={values.archiveNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.archiveNumber && (
                    <span className="error-message">
                      {errors.archiveNumber}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Tanggal Arsip <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    name="archiveDate"
                    className={`form-input ${
                      errors.archiveDate ? "error" : ""
                    }`}
                    value={values.archiveDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.archiveDate && (
                    <span className="error-message">{errors.archiveDate}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Judul Arsip <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  className={`form-input ${errors.title ? "error" : ""}`}
                  placeholder="Masukkan judul arsip"
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.title && (
                  <span className="error-message">{errors.title}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Deskripsi</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  placeholder="Masukkan deskripsi arsip (opsional)"
                  rows="4"
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Klasifikasi <span className="required">*</span>
                  </label>
                  <select
                    name="classificationId"
                    className={`form-input ${
                      errors.classificationId ? "error" : ""
                    }`}
                    value={values.classificationId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Pilih Klasifikasi</option>
                    {classifications.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.code} - {cls.name}
                      </option>
                    ))}
                  </select>
                  {errors.classificationId && (
                    <span className="error-message">
                      {errors.classificationId}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Status <span className="required">*</span>
                  </label>
                  <select
                    name="status"
                    className="form-input"
                    value={values.status}
                    onChange={handleChange}
                  >
                    <option value="aktif">Aktif</option>
                    <option value="inaktif">Inaktif</option>
                    <option value="usul-musnah">Usul Musnah</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Unit/Asal <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="originUnit"
                  className={`form-input ${errors.originUnit ? "error" : ""}`}
                  placeholder="Nama unit/bagian asal arsip"
                  value={values.originUnit}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.originUnit && (
                  <span className="error-message">{errors.originUnit}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  File Dokumen <span className="required">*</span>
                </label>
                <div className="file-upload">
                  <input
                    type="file"
                    id="file"
                    name="file"
                    className="file-input"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    onBlur={handleBlur}
                  />
                  <label htmlFor="file" className="file-label">
                    📎 {fileName || "Pilih File (PDF, JPG, PNG - Max 10MB)"}
                  </label>
                </div>
                {errors.file && (
                  <span className="error-message">{errors.file}</span>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/archives")}
                  disabled={loading}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Menyimpan..." : "Simpan Arsip"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default NewArchive;
