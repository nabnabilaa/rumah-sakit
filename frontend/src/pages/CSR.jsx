import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { csrAPI } from '../lib/api';
import './CSR.css';

export default function CSR() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCSR = async () => {
      try {
        const response = await csrAPI.getAll();
        setPrograms(response.data);
      } catch (error) {
        console.error('Error fetching CSR programs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCSR();
  }, []);

  return (
    <div className="csr-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Program CSR</h1>
          <p>Komitmen kami untuk memberikan dampak positif kepada masyarakat</p>
        </div>
      </motion.section>

      {/* CSR Programs */}
      <section className="section">
        <div className="container">
          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem' }}>Loading...</p>
          ) : (
            <div className="csr-grid">
              {programs.map((program, index) => (
                <motion.div
                  key={program.id}
                  className="csr-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <div className="csr-image">
                    <img src={program.image} alt={program.title} />
                  </div>
                  <div className="csr-content">
                    <span className="csr-category">{program.category}</span>
                    <h3>{program.title}</h3>
                    <p className="csr-description">{program.description}</p>
                    {program.partner && (
                      <p className="csr-partner">
                        <strong>Mitra:</strong> {program.partner}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && programs.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
              Tidak ada program CSR tersedia
            </p>
          )}
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="section impact-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Dampak Sosial Kami</h2>
          </motion.div>

          <div className="impact-grid">
            {[
              { number: '5000+', label: 'Orang Terlayani' },
              { number: '15+', label: 'Program Aktif' },
              { number: '8', label: 'Tahun Berdedikasi' },
              { number: '50+', label: 'Mitra Strategis' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="impact-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="impact-number">{stat.number}</h4>
                <p className="impact-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
