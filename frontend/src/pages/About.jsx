import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { profileAPI } from '../lib/api';
import './About.css';

export default function About() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await profileAPI.get();
        setProfile(response.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading...</div>;

  return (
    <div className="about-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Tentang RS Sehat Sentosa</h1>
          <p>Melayani dengan hati, menyembuhkan dengan teknologi</p>
        </div>
      </motion.section>

      {/* History */}
      {profile?.history && (
        <section className="section">
          <div className="container">
            <motion.div
              className="about-content"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="about-text">
                <h2>Sejarah Kami</h2>
                <p>{profile.history}</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1551190822-a9ce113ac100?auto=compress&w=600"
                alt="History"
                className="about-image"
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Vision & Mission */}
      <section className="section vision-mission">
        <div className="container">
          <div className="vision-mission-grid">
            <motion.div
              className="vision-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Visi Kami</h3>
              <p>{profile?.vision || 'Visi rumah sakit'}</p>
            </motion.div>
            <motion.div
              className="mission-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Misi Kami</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{profile?.mission || 'Misi rumah sakit'}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      {profile?.certifications && profile.certifications.length > 0 && (
        <section className="section certifications">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Sertifikasi & Akreditasi</h2>
              <p>Kami telah tersertifikasi oleh lembaga internasional terkemuka</p>
            </motion.div>

            <div className="certifications-grid">
              {profile.certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="cert-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="cert-icon">✓</div>
                  <h4>{cert.name}</h4>
                  <p className="cert-year">{cert.year}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Organization Structure */}
      {profile?.organization_structure && (
        <section className="section org-structure">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Struktur Organisasi</h2>
              <p style={{ whiteSpace: 'pre-line' }}>{profile.organization_structure}</p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
