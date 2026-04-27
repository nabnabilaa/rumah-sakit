import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { faqAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import '../admin/AdminTable.css';

export default function AdminFAQ() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    order: 0,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const response = await faqAPI.adminGetAll();
      setFaqs(response.data.sort((a, b) => a.order - b.order));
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
        await faqAPI.update(editingId, formData);
      } else {
        await faqAPI.create(formData);
      }
      setShowForm(false);
      setFormData({ question: '', answer: '', order: 0 });
      setEditingId(null);
      fetchFAQs();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus FAQ ini?')) {
      try {
        await faqAPI.delete(id);
        fetchFAQs();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (faq) => {
    setFormData(faq);
    setEditingId(faq.id);
    setShowForm(true);
  };

  const handleReorder = async (id, direction) => {
    const faq = faqs.find(f => f.id === id);
    const newOrder = direction === 'up' ? faq.order - 1 : faq.order + 1;
    if (newOrder < 0) return;
    
    try {
      await faqAPI.update(id, { ...faq, order: newOrder });
      fetchFAQs();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <AdminLayout>
      <div className="admin-table-page">
        <motion.div className="page-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>Kelola FAQ</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus size={20} /> {showForm ? 'Batal' : 'Tambah FAQ'}
          </button>
        </motion.div>

        {showForm && (
          <motion.form
            className="admin-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="form-group">
              <label>Pertanyaan</label>
              <input
                type="text"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Jawaban</label>
              <textarea
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                rows="4"
                required
              />
            </div>
            <div className="form-group" style={{ maxWidth: '150px' }}>
              <label>Urutan</label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                min="0"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Perbarui' : 'Tambah'} FAQ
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
                  <th>Pertanyaan</th>
                  <th>Urutan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {faqs.map((faq) => (
                  <tr key={faq.id}>
                    <td>{faq.question}</td>
                    <td>{faq.order}</td>
                    <td>
                      <button
                        className="btn-small btn-edit"
                        onClick={() => handleReorder(faq.id, 'up')}
                        title="Naik"
                      >
                        <ArrowUp size={16} />
                      </button>
                      <button
                        className="btn-small btn-edit"
                        onClick={() => handleReorder(faq.id, 'down')}
                        title="Turun"
                      >
                        <ArrowDown size={16} />
                      </button>
                      <button
                        className="btn-small btn-edit"
                        onClick={() => handleEdit(faq)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn-small btn-delete"
                        onClick={() => handleDelete(faq.id)}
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
