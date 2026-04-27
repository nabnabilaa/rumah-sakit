import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { contactAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import '../admin/AdminTable.css';

export default function AdminContact() {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    phone: '',
    emergency_phone: '',
    email: '',
    address: '',
    map_embed: '',
  });

  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    try {
      const response = await contactAPI.get();
      setFormData(response.data);
      setContact(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await contactAPI.update(formData);
      alert('Kontak berhasil diperbarui!');
      fetchContact();
    } catch (error) {
      console.error('Error:', error);
      alert('Gagal memperbarui kontak');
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

  return (
    <AdminLayout>
      <div className="admin-table-page">
        <motion.div className="page-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>Kelola Kontak</h1>
        </motion.div>

        <motion.form
          className="admin-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="form-grid">
            <div className="form-group">
              <label>Telepon</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Telepon Darurat (24 Jam)</label>
              <input
                type="text"
                value={formData.emergency_phone}
                onChange={(e) => setFormData({ ...formData, emergency_phone: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Alamat</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Embed Peta (HTML/iframe)</label>
            <textarea
              value={formData.map_embed}
              onChange={(e) => setFormData({ ...formData, map_embed: e.target.value })}
              rows="4"
              placeholder="Paste iframe HTML dari Google Maps"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Perbarui Kontak
          </button>
        </motion.form>
      </div>
    </AdminLayout>
  );
}
