import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { serviceAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import '../admin/AdminTable.css';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '',
    category: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceAPI.adminGetAll();
      setServices(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await serviceAPI.update(editingId, formData);
      } else {
        await serviceAPI.create(formData);
      }
      setShowForm(false);
      setFormData({ name: '', description: '', icon: '', category: '' });
      setEditingId(null);
      fetchServices();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus layanan ini?')) {
      try {
        await serviceAPI.delete(id);
        fetchServices();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (service) => {
    setFormData(service);
    setEditingId(service.id);
    setShowForm(true);
  };

  return (
    <AdminLayout>
      <div className="admin-table-page">
        <motion.div className="page-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>Kelola Layanan</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus size={20} /> {showForm ? 'Batal' : 'Tambah Layanan'}
          </button>
        </motion.div>

        {showForm && (
          <motion.form
            className="admin-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="form-grid">
              <div className="form-group">
                <label>Nama Layanan</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Kategori</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Icon</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="Icon name or emoji"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Deskripsi</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="3"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Perbarui' : 'Tambah'} Layanan
            </button>
          </motion.form>
        )}

        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <motion.div className="table-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kategori</th>
                  <th>Deskripsi</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id}>
                    <td>{service.name}</td>
                    <td>{service.category}</td>
                    <td>{service.description.substring(0, 50)}...</td>
                    <td>
                      <button
                        className="btn-small btn-edit"
                        onClick={() => handleEdit(service)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn-small btn-delete"
                        onClick={() => handleDelete(service.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}
