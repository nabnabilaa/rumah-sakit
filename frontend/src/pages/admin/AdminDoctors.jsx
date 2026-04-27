import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { doctorAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import '../admin/AdminTable.css';

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    photo: '',
    schedule: '',
    education: '',
    bio: '',
    polyclinic: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await doctorAPI.adminGetAll();
      setDoctors(response.data);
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
        await doctorAPI.update(editingId, formData);
      } else {
        await doctorAPI.create(formData);
      }
      setShowForm(false);
      setFormData({ name: '', specialization: '', photo: '', schedule: '', education: '', bio: '', polyclinic: '' });
      setEditingId(null);
      fetchDoctors();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus dokter ini?')) {
      try {
        await doctorAPI.delete(id);
        fetchDoctors();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (doctor) => {
    setFormData(doctor);
    setEditingId(doctor.id);
    setShowForm(true);
  };

  return (
    <AdminLayout>
      <div className="admin-table-page">
        <motion.div className="page-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>Kelola Dokter</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus size={20} /> {showForm ? 'Batal' : 'Tambah Dokter'}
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
                <label>Nama</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Spesialisasi</label>
                <input
                  type="text"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Foto URL</label>
                <input
                  type="url"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Jadwal</label>
                <input
                  type="text"
                  value={formData.schedule}
                  onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Pendidikan</label>
                <input
                  type="text"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Poliklinik</label>
                <input
                  type="text"
                  value={formData.polyclinic}
                  onChange={(e) => setFormData({ ...formData, polyclinic: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows="3"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Perbarui' : 'Tambah'} Dokter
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
                  <th>Spesialisasi</th>
                  <th>Poliklinik</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doctor) => (
                  <tr key={doctor.id}>
                    <td>{doctor.name}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.polyclinic}</td>
                    <td>
                      <button
                        className="btn-small btn-edit"
                        onClick={() => handleEdit(doctor)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn-small btn-delete"
                        onClick={() => handleDelete(doctor.id)}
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
