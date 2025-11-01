// Dashboard Page

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import ArchiveService from "../services/archiveService";
import ClassificationService from "../services/classificationService";
import { formatDate } from "../utils/helpers";
import Badge from "../components/common/Badge";
import "./Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    aktif: 0,
    inaktif: 0,
    usulMusnah: 0,
  });
  const [recentArchives, setRecentArchives] = useState([]);
  const [classifications, setClassifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsData, recentData, classificationsData] = await Promise.all([
        ArchiveService.getStatistics(),
        ArchiveService.getRecentArchives(5),
        ClassificationService.getClassifications(),
      ]);

      setStats(statsData);
      setRecentArchives(recentData);
      setClassifications(classificationsData);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const getClassificationName = (classificationId) => {
    const classification = classifications.find(
      (c) => c.id === classificationId
    );
    return classification ? classification.name : "-";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="page-header">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Ringkasan sistem manajemen arsip</p>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-card-primary">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Arsip</div>
            </div>
          </div>

          <div className="stat-card stat-card-success">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats.aktif}</div>
              <div className="stat-label">Arsip Aktif</div>
            </div>
          </div>

          <div className="stat-card stat-card-warning">
            <div className="stat-icon">⏸️</div>
            <div className="stat-content">
              <div className="stat-value">{stats.inaktif}</div>
              <div className="stat-label">Arsip Inaktif</div>
            </div>
          </div>

          <div className="stat-card stat-card-danger">
            <div className="stat-icon">🗑️</div>
            <div className="stat-content">
              <div className="stat-value">{stats.usulMusnah}</div>
              <div className="stat-label">Usul Musnah</div>
            </div>
          </div>
        </div>

        {/* Recent Archives */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Arsip Terbaru</h2>
            <Link to="/archives" className="section-link">
              Lihat Semua →
            </Link>
          </div>

          <div className="card">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>No. Arsip</th>
                    <th>Judul</th>
                    <th>Klasifikasi</th>
                    <th>Tanggal</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentArchives.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: "center" }}>
                        Belum ada arsip
                      </td>
                    </tr>
                  ) : (
                    recentArchives.map((archive) => (
                      <tr key={archive.id}>
                        <td className="font-mono">{archive.archiveNumber}</td>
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
                        <td>{formatDate(archive.archiveDate)}</td>
                        <td>
                          <Badge status={archive.status}>
                            {archive.status}
                          </Badge>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Classifications Summary */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Klasifikasi Arsip</h2>
            <Link to="/classifications" className="section-link">
              Kelola →
            </Link>
          </div>

          <div className="classifications-grid">
            {classifications.slice(0, 6).map((classification) => (
              <div key={classification.id} className="classification-card">
                <div className="classification-code">{classification.code}</div>
                <div className="classification-name">{classification.name}</div>
                <Badge status={classification.archiveType}>
                  {classification.archiveType}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
