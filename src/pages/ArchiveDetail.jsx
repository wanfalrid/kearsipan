// Archive Detail Page

import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import ArchiveService from "../services/archiveService";
import ClassificationService from "../services/classificationService";
import Badge from "../components/common/Badge";
import ConfirmModal from "../components/common/ConfirmModal";
import { useToast } from "../hooks/useToast";
import { useAuth } from "../hooks/useAuth";
import Toast from "../components/common/Toast";
import { formatDate, formatDateTime } from "../utils/helpers";
import "./ArchiveDetail.css";

const ArchiveDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { toasts, success, error: showError, removeToast } = useToast();

  const [archive, setArchive] = useState(null);
  const [classification, setClassification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);

  useEffect(() => {
    loadArchive();
  }, [id]);

  const loadArchive = async () => {
    try {
      setLoading(true);
      const archiveData = await ArchiveService.getArchiveById(id);
      setArchive(archiveData);

      // Load classification
      if (archiveData.classificationId) {
        const classificationData =
          await ClassificationService.getClassificationById(
            archiveData.classificationId
          );
        setClassification(classificationData);
      }
    } catch (err) {
      showError("Arsip tidak ditemukan");
      setTimeout(() => {
        navigate("/archives");
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await ArchiveService.deleteArchive(id);
      success("Arsip berhasil dihapus");
      setTimeout(() => {
        navigate("/archives");
      }, 1000);
    } catch (err) {
      showError(err.message || "Gagal menghapus arsip");
    }
  };

  const handleDownload = () => {
    if (archive?.fileUrl) {
      // In real app, this would download from server
      alert(
        `Download file: ${archive.fileUrl}\n\n(Mock - file download tidak tersedia)`
      );
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">Loading...</div>
      </DashboardLayout>
    );
  }

  if (!archive) {
    return null;
  }

  return (
    <>
      <Toast toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete}
        title="Hapus Arsip"
        message="Apakah Anda yakin ingin menghapus arsip ini? Tindakan ini tidak dapat dibatalkan."
        confirmText="Hapus"
        type="danger"
      />

      <DashboardLayout>
        <div className="archive-detail-page">
          <div className="page-header">
            <div>
              <Link to="/archives" className="back-link">
                ← Kembali ke Daftar Arsip
              </Link>
              <h1 className="page-title">{archive.title}</h1>
              <div className="archive-meta">
                <Badge status={archive.status}>{archive.status}</Badge>
                <span className="archive-number">{archive.archiveNumber}</span>
              </div>
            </div>
            {isAdmin() && (
              <button
                className="btn btn-danger"
                onClick={() => setDeleteModal(true)}
              >
                🗑️ Hapus Arsip
              </button>
            )}
          </div>

          <div className="detail-grid">
            {/* Main Info */}
            <div className="card">
              <h2 className="card-title">Informasi Arsip</h2>

              <div className="detail-row">
                <div className="detail-label">No. Arsip</div>
                <div className="detail-value font-mono">
                  {archive.archiveNumber}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Judul</div>
                <div className="detail-value">{archive.title}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Deskripsi</div>
                <div className="detail-value">{archive.description || "-"}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Klasifikasi</div>
                <div className="detail-value">
                  {classification ? (
                    <div>
                      <strong>{classification.code}</strong> -{" "}
                      {classification.name}
                      <div className="text-sm text-muted">
                        {classification.description}
                      </div>
                    </div>
                  ) : (
                    "-"
                  )}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Unit/Asal</div>
                <div className="detail-value">{archive.originUnit}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Tanggal Arsip</div>
                <div className="detail-value">
                  {formatDate(archive.archiveDate)}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Status</div>
                <div className="detail-value">
                  <Badge status={archive.status}>{archive.status}</Badge>
                </div>
              </div>
            </div>

            {/* File & Metadata */}
            <div className="detail-sidebar">
              <div className="card">
                <h3 className="card-title">File Dokumen</h3>
                <div className="file-info">
                  <div className="file-icon">📄</div>
                  <div className="file-name">
                    {archive.fileUrl?.split("/").pop() || "document.pdf"}
                  </div>
                </div>
                <button
                  className="btn btn-primary btn-block"
                  onClick={handleDownload}
                >
                  📥 Download File
                </button>
              </div>

              <div className="card">
                <h3 className="card-title">Metadata</h3>

                <div className="metadata-item">
                  <div className="metadata-label">Dibuat Pada</div>
                  <div className="metadata-value">
                    {formatDateTime(archive.createdAt)}
                  </div>
                </div>

                {archive.updatedAt && (
                  <div className="metadata-item">
                    <div className="metadata-label">Terakhir Diubah</div>
                    <div className="metadata-value">
                      {formatDateTime(archive.updatedAt)}
                    </div>
                  </div>
                )}

                <div className="metadata-item">
                  <div className="metadata-label">ID Arsip</div>
                  <div className="metadata-value font-mono text-sm">
                    {archive.id}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default ArchiveDetail;
