import { useState } from 'react';
import { motion } from 'framer-motion';
import { registrationAPI, contactAPI, doctorAPI } from '../lib/api';
import { CheckCircle, AlertCircle } from 'lucide-react';
import './PatientInfo.css';

export default function PatientInfo() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    date_of_birth: '',
    address: '',
    polyclinic: '',
    doctor_id: '',
    preferred_date: '',
    notes: '',
  });
  const [doctors, setDoctors] = useState([]);
  const [polyclinics, setPolyclinics] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registrationAPI.create(formData);
      setSubmitted(true);
      setFormData({
        full_name: '',
        phone: '',
        email: '',
        date_of_birth: '',
        address: '',
        polyclinic: '',
        doctor_id: '',
        preferred_date: '',
        notes: '',
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting registration:', error);
    } finally {
      setLoading(false);
    }
  };

  useState(() => {
    const fetchData = async () => {
      try {
        const [docRes, contactRes] = await Promise.all([
          doctorAPI.getAll(),
          contactAPI.get(),
        ]);
        setDoctors(docRes.data);
        const polys = [...new Set(docRes.data.map(d => d.polyclinic).filter(Boolean))];
        setPolyclinics(polys);
        setContact(contactRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="patient-info-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Informasi Pasien</h1>
          <p>Panduan dan formulir pendaftaran untuk pasien baru dan lama</p>
        </div>
      </motion.section>

      {/* Info Sections */}
      <section className="section info-section">
        <div className="container">
          <div className="info-grid">
            {contact && (
              <>
                <motion.div
                  className="info-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h3>📞 Hubungi Kami</h3>
                  <p>Telepon: {contact.phone || '-'}</p>
                  <p>Darurat: {contact.emergency_phone || '-'}</p>
                  <p>Email: {contact.email || '-'}</p>
                </motion.div>

                <motion.div
                  className="info-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3>🕐 Jam Operasional</h3>
                  {contact.operating_hours && Object.entries(contact.operating_hours).map(([key, value]) => (
                    <p key={key}>{key.replace(/_/g, ' ')}: {value}</p>
                  ))}
                </motion.div>

                <motion.div
                  className="info-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h3>📍 Lokasi</h3>
                  <p>{contact.address || '-'}</p>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="section registration-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Pendaftaran Rawat Jalan</h2>
            <p>Daftar sekarang untuk mendapatkan layanan yang lebih baik</p>
          </motion.div>

          <motion.form
            className="registration-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {submitted && (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle size={24} />
                <p>Pendaftaran berhasil! Kami akan menghubungi Anda segera.</p>
              </motion.div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nama Lengkap *</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">No. Telepon *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tanggal Lahir</label>
                <input
                  type="date"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Alamat</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="form-textarea"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Poliklinik</label>
                <select
                  name="polyclinic"
                  value={formData.polyclinic}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">-- Pilih Poliklinik --</option>
                  {polyclinics.map((poly) => (
                    <option key={poly} value={poly}>{poly}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Dokter</label>
                <select
                  name="doctor_id"
                  value={formData.doctor_id}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">-- Pilih Dokter --</option>
                  {doctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>{doc.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tanggal Kunjungan Diinginkan</label>
              <input
                type="date"
                name="preferred_date"
                value={formData.preferred_date}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Catatan / Keluhan</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                className="form-textarea"
                rows="4"
                placeholder="Jelaskan keluhan atau kebutuhan medis Anda..."
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Mengirim...' : 'Daftar Sekarang'}
            </button>
          </motion.form>
        </div>
      </section>

      {/* Guidelines */}
      <section className="section guidelines-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Panduan Kunjungan</h2>
          </motion.div>

          <div className="guidelines-grid">
            {[
              { title: 'Persiapan Kunjungan', items: ['Bawa kartu identitas', 'Bawa kartu BPJS/Asuransi', 'Tiba 15 menit lebih awal'] },
              { title: 'Jam Besuk', items: ['Sesi 1: 11:00 - 13:00', 'Sesi 2: 17:00 - 19:00', 'Maksimal 2 pengunjung'] },
              { title: 'Larangan Besuk', items: ['Anak-anak di bawah 5 tahun', 'Pengunjung sakit/flu', 'Membawa makanan berbahaya'] },
            ].map((guide, index) => (
              <motion.div
                key={guide.title}
                className="guideline-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4>{guide.title}</h4>
                <ul>
                  {guide.items.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
