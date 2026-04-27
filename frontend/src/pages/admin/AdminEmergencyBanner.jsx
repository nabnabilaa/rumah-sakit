import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { emergencyBannerAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import '../admin/AdminTable.css';

export default function AdminEmergencyBanner() {
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    message: '',
    type: 'info',
    is_active: false,
  });

  useEffect(() => {
    fetchBanner();
  }, []);

  const fetchBanner = async () => {
    try {
      const response = await emergencyBannerAPI.get();
      setFormData(response.data);
      setBanner(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await emergencyBannerAPI.update(formData);
      alert('Banner berhasil diperbarui!');
      fetchBanner();
    } catch (error) {
      console.error('Error:', error);
      alert('Gagal memperbarui banner');
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="admin-table-page">
          <p className="loading">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  const bannerClass = {
    info: 'banner-info',
    warning: 'banner-warning',
    danger: 'banner-danger',
  }[formData.type] || 'banner-info';

  return (
    <AdminLayout>
      <div className="admin-table-page">
        <motion.div className="page-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>Kelola Banner Darurat</h1>
        </motion.div>

        <motion.form
          className="admin-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="form-group">
            <label>Pesan</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows="3"
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Tipe</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="info">Informasi (Biru)</option>
                <option value="warning">Peringatan (Kuning)</option>
                <option value="danger">Penting (Merah)</option>
              </select>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                id="active"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              />
              <label htmlFor="active" style={{ margin: 0 }}>Aktifkan Banner</label>
            </div>
          </div>

          <div className="form-group">
            <label>Pratinjau</label>
            {formData.is_active && (
              <div className={`${bannerClass} emergency-preview`}>
                {formData.message}
              </div>
            )}
            {!formData.is_active && (
              <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                Banner akan ditampilkan ketika diaktifkan
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            Perbarui Banner
          </button>
        </motion.form>
      </div>
    </AdminLayout>
  );
}
