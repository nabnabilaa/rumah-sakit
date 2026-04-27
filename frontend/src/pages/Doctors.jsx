import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { doctorAPI } from '../lib/api';
import './Doctors.css';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docRes, specRes] = await Promise.all([
          doctorAPI.getAll(),
          fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8001/api'}/specializations`).then(r => r.json()),
        ]);
        setDoctors(docRes.data);
        setSpecializations(['all', ...specRes]);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  let filtered = doctors;
  if (selectedSpec !== 'all') {
    filtered = filtered.filter(d => d.specialization === selectedSpec);
  }
  if (searchTerm) {
    filtered = filtered.filter(d =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return (
    <div className="doctors-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Tim Dokter Kami</h1>
          <p>Dokter spesialis berpengalaman siap melayani Anda</p>
        </div>
      </motion.section>

      {/* Filters */}
      <section className="section">
        <div className="container">
          {/* Search */}
          <motion.div
            className="search-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Search size={20} />
            <input
              type="text"
              placeholder="Cari dokter..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </motion.div>

          {/* Specialization Filter */}
          <motion.div
            className="specialization-filter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {specializations.map((spec) => (
              <button
                key={spec}
                className={`spec-btn ${selectedSpec === spec ? 'active' : ''}`}
                onClick={() => setSelectedSpec(spec)}
              >
                {spec === 'all' ? 'Semua Spesialisasi' : spec}
              </button>
            ))}
          </motion.div>

          {/* Doctors Grid */}
          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem' }}>Loading...</p>
          ) : (
            <div className="doctors-full-grid">
              {filtered.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  className="doctor-full-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <div className="doctor-image">
                    <img src={doctor.photo} alt={doctor.name} />
                    <div className="doctor-overlay">
                      <div className="doctor-specs">
                        {doctor.schedule && <span>📅 {doctor.schedule}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="doctor-details">
                    <h3>{doctor.name}</h3>
                    <p className="specialization">{doctor.specialization}</p>
                    {doctor.polyclinic && <p className="polyclinic">🏥 {doctor.polyclinic}</p>}
                    <p className="bio">{doctor.bio}</p>
                    {doctor.education && (
                      <p className="education">Pendidikan: {doctor.education}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
              Dokter tidak ditemukan
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
