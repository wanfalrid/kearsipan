// Archives List Page

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import ArchiveService from "../services/archiveService";
import ClassificationService from "../services/classificationService";
import ConfirmModal from "../components/common/ConfirmModal";
import Badge from "../components/common/Badge";
import { useToast } from "../hooks/useToast";
import { useAuth } from "../hooks/useAuth";
import Toast from "../components/common/Toast";
import { formatDate } from "../utils/helpers";
import "./Archives.css";

const Archives = () => {
  const [archives, setArchives] = useState([]);
  const [classifications, setClassifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    archiveId: null,
  });

  // Filters
  const [search, setSearch] = useState("");
  const [filterClassification, setFilterClassification] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");

  // Pagination
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 0,
  });

  const { toasts, success, error: showError, removeToast } = useToast();
  const { isAdmin } = useAuth();

  useEffect(() => {
    loadClassifications();
  }, []);

  useEffect(() => {
    loadArchives();
  }, [
    search,
    filterClassification,
    filterStatus,
    filterDateFrom,
    filterDateTo,
    pagination.page,
  ]);

  const loadClassifications = async () => {
    try {
      const data = await ClassificationService.getClassifications();
      setClassifications(data);
    } catch (err) {
      console.error("Error loading classifications:", err);
    }
  };

  const loadArchives = async () => {
    try {
      setLoading(true);
      const result = await ArchiveService.getArchives({
        search,
        classificationId: filterClassification,
        status: filterStatus,
        dateFrom: filterDateFrom,
        dateTo: filterDateTo,
        page: pagination.page,
        limit: 10,
      });

      setArchives(result.data);
      setPagination({
        page: result.page,
        total: result.total,
        totalPages: result.totalPages,
      });
    } catch (err) {
      showError("Gagal memuat data arsip");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleFilterChange = (filterType, value) => {
    setPagination((prev) => ({ ...prev, page: 1 }));

    switch (filterType) {
      case "classification":
        setFilterClassification(value);
        break;
      case "status":
        setFilterStatus(value);
        break;
      case "dateFrom":
        setFilterDateFrom(value);
        break;
      case "dateTo":
        setFilterDateTo(value);
        break;
      default:
        break;
    }
  };

  const clearFilters = () => {
    setSearch("");
    setFilterClassification("");
    setFilterStatus("");
    setFilterDateFrom("");
    setFilterDateTo("");
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleDelete = async () => {
    try {
      await ArchiveService.deleteArchive(deleteModal.archiveId);
      success("Arsip berhasil dihapus");
      loadArchives();
    } catch (err) {
      showError(err.message || "Gagal menghapus arsip");
    }
  };

  const getClassificationName = (classificationId) => {
    const classification = classifications.find(
      (c) => c.id === classificationId
    );
    return classification ? classification.name : "-";
  };

  return (
    <>
      <Toast toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, archiveId: null })}
        onConfirm={handleDelete}
        title="Hapus Arsip"
        message="Apakah Anda yakin ingin menghapus arsip ini? Tindakan ini tidak dapat dibatalkan."
        confirmText="Hapus"
        type="danger"
      />

      <DashboardLayout>
        <div className="archives-page">
          <div className="page-header">
            <div>
              <h1 className="page-title">Daftar Arsip</h1>
              <p className="page-subtitle">Kelola semua arsip dokumen</p>
            </div>
            <Link to="/archives/new" className="btn btn-primary">
              ➕ Tambah Arsip
            </Link>
          </div>

          {/* Filters */}
          <div className="card filters-card">
            <div className="filters-grid">
              <div className="filter-group">
                <input
                  type="text"
                  className="filter-input"
                  placeholder="🔍 Cari no. arsip atau judul..."
                  value={search}
                  onChange={handleSearch}
                />
              </div>

              <div className="filter-group">
                <select
                  className="filter-select"
                  value={filterClassification}
                  onChange={(e) =>
                    handleFilterChange("classification", e.target.value)
                  }
                >
                  <option value="">Semua Klasifikasi</option>
                  {classifications.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.code} - {cls.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <select
                  className="filter-select"
                  value={filterStatus}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                >
                  <option value="">Semua Status</option>
                  <option value="aktif">Aktif</option>
                  <option value="inaktif">Inaktif</option>
                  <option value="usul-musnah">Usul Musnah</option>
                </select>
              </div>

              <div className="filter-group">
                <input
                  type="date"
                  className="filter-input"
                  placeholder="Dari Tanggal"
                  value={filterDateFrom}
                  onChange={(e) =>
                    handleFilterChange("dateFrom", e.target.value)
                  }
                />
              </div>

              <div className="filter-group">
                <input
                  type="date"
                  className="filter-input"
                  placeholder="Sampai Tanggal"
                  value={filterDateTo}
                  onChange={(e) => handleFilterChange("dateTo", e.target.value)}
                />
              </div>

              <div className="filter-group">
                <button className="btn btn-secondary" onClick={clearFilters}>
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="card">
            {loading ? (
              <div className="loading-container">Loading...</div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>No. Arsip</th>
                        <th>Judul Arsip</th>
                        <th>Klasifikasi</th>
                        <th>Unit/Asal</th>
                        <th>Tanggal</th>
                        <th>Status</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {archives.length === 0 ? (
                        <tr>
                          <td
                            colSpan="7"
                            style={{ textAlign: "center", padding: "40px" }}
                          >
                            Tidak ada data arsip
                          </td>
                        </tr>
                      ) : (
                        archives.map((archive) => (
                          <tr key={archive.id}>
                            <td className="font-mono">
                              {archive.archiveNumber}
                            </td>
                            <td>
                              <Link
                                to={`/archives/${archive.id}`}
                                className="table-link"
                              >
                                {archive.title}
                              </Link>
                            </td>
                            <td>
                              {getClassificationName(archive.classificationId)}
                            </td>
                            <td>{archive.originUnit}</td>
                            <td>{formatDate(archive.archiveDate)}</td>
                            <td>
                              <Badge status={archive.status}>
                                {archive.status}
                              </Badge>
                            </td>
                            <td>
                              <div className="action-buttons">
                                <Link
                                  to={`/archives/${archive.id}`}
                                  className="btn-action btn-view"
                                  title="Lihat Detail"
                                >
                                  👁️
                                </Link>
                                {isAdmin() && (
                                  <button
                                    className="btn-action btn-delete"
                                    title="Hapus"
                                    onClick={() =>
                                      setDeleteModal({
                                        isOpen: true,
                                        archiveId: archive.id,
                                      })
                                    }
                                  >
                                    🗑️
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="pagination">
                    <button
                      className="pagination-btn"
                      disabled={pagination.page === 1}
                      onClick={() =>
                        setPagination((prev) => ({
                          ...prev,
                          page: prev.page - 1,
                        }))
                      }
                    >
                      ← Previous
                    </button>
                    <span className="pagination-info">
                      Halaman {pagination.page} dari {pagination.totalPages}
                    </span>
                    <button
                      className="pagination-btn"
                      disabled={pagination.page === pagination.totalPages}
                      onClick={() =>
                        setPagination((prev) => ({
                          ...prev,
                          page: prev.page + 1,
                        }))
                      }
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default Archives;
