import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { articleAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import '../admin/AdminTable.css';

export default function AdminArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    category: '',
    author: '',
    is_published: false,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await articleAPI.adminGetAll();
      setArticles(response.data);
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
        await articleAPI.update(editingId, formData);
      } else {
        await articleAPI.create(formData);
      }
      setShowForm(false);
      setFormData({ title: '', excerpt: '', content: '', image: '', category: '', author: '', is_published: false });
      setEditingId(null);
      fetchArticles();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus artikel ini?')) {
      try {
        await articleAPI.delete(id);
        fetchArticles();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (article) => {
    setFormData(article);
    setEditingId(article.id);
    setShowForm(true);
  };

  return (
    <AdminLayout>
      <div className="admin-table-page">
        <motion.div className="page-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>Kelola Artikel</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus size={20} /> {showForm ? 'Batal' : 'Tambah Artikel'}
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
                <label>Judul</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
                <label>Penulis</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>URL Gambar</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Ringkasan</label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows="2"
                required
              />
            </div>
            <div className="form-group">
              <label>Konten</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows="5"
                required
              />
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                id="published"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
              />
              <label htmlFor="published" style={{ margin: 0 }}>Publikasikan</label>
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Perbarui' : 'Tambah'} Artikel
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
                  <th>Judul</th>
                  <th>Penulis</th>
                  <th>Kategori</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr key={article.id}>
                    <td>{article.title}</td>
                    <td>{article.author}</td>
                    <td>{article.category}</td>
                    <td>{article.is_published ? '✓ Dipublikasikan' : 'Draf'}</td>
                    <td>
                      <button
                        className="btn-small btn-edit"
                        onClick={() => handleEdit(article)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn-small btn-delete"
                        onClick={() => handleDelete(article.id)}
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
