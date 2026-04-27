import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Clock, Award } from 'lucide-react';
import { useState, useEffect } from 'react';
import { serviceAPI, doctorAPI, articleAPI } from '../lib/api';
import './Home.css';

export default function Home() {
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servRes, docRes, artRes] = await Promise.all([
          serviceAPI.getAll(),
          doctorAPI.getAll(),
          articleAPI.getAll(),
        ]);
        setServices(servRes.data.slice(0, 6));
        setDoctors(docRes.data.slice(0, 4));
        setArticles(artRes.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kesehatan Anda Adalah Prioritas Kami
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Layanan kesehatan berkualitas internasional dengan sentuhan kemanusiaan
          </motion.p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/patient-info" className="btn btn-primary">
              Daftar Pasien Baru <ArrowRight size={20} />
            </Link>
            <Link to="/doctors" className="btn btn-secondary">
              Temukan Dokter
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=compress&w=800"
            alt="Hospital"
          />
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="features-grid">
            <motion.div
              className="feature-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="feature-icon">
                <Heart size={32} />
              </div>
              <h3>Layanan Terbaik</h3>
              <p>Kami menyediakan layanan kesehatan komprehensif dengan standar internasional</p>
            </motion.div>
            <motion.div
              className="feature-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3>Dokter Profesional</h3>
              <p>Tim dokter dan tenaga medis berpengalaman lebih dari 15 tahun</p>
            </motion.div>
            <motion.div
              className="feature-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="feature-icon">
                <Clock size={32} />
              </div>
              <h3>Layanan 24 Jam</h3>
              <p>IGD dan farmasi beroperasi 24 jam untuk kebutuhan mendesak Anda</p>
            </motion.div>
            <motion.div
              className="feature-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="feature-icon">
                <Award size={32} />
              </div>
              <h3>Akreditasi Internasional</h3>
              <p>Tersertifikasi JCI dan terakreditasi paripurna oleh KARS</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-highlight">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Layanan Unggulan</h2>
            <p>Berbagai layanan kesehatan yang kami sediakan untuk memenuhi kebutuhan Anda</p>
          </motion.div>

          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading...</p>
          ) : (
            <div className="services-grid">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  className="service-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <div className="service-icon">
                    <span>{service.icon || '🏥'}</span>
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </motion.div>
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/services" className="btn btn-primary">
              Lihat Semua Layanan <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      {!loading && doctors.length > 0 && (
        <section className="section doctors-highlight">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Dokter Kami</h2>
              <p>Tim dokter spesialis berpengalaman siap melayani Anda</p>
            </motion.div>

            <div className="doctors-grid">
              {doctors.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  className="doctor-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <img src={doctor.photo} alt={doctor.name} />
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p className="specialization">{doctor.specialization}</p>
                    <p className="bio">{doctor.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/doctors" className="btn btn-primary">
                Lihat Semua Dokter <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Articles Section */}
      {!loading && articles.length > 0 && (
        <section className="section articles-highlight">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Artikel & Berita</h2>
              <p>Informasi kesehatan terbaru dan tips hidup sehat</p>
            </motion.div>

            <div className="articles-grid">
              {articles.map((article, index) => (
                <motion.div
                  key={article.id}
                  className="article-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <img src={article.image} alt={article.title} />
                  <div className="article-content">
                    <span className="article-category">{article.category}</span>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <div className="article-meta">
                      <span className="author">Oleh {article.author}</span>
                      <span className="date">
                        {new Date(article.published_at).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/news" className="btn btn-primary">
                Baca Semua Artikel <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <motion.section
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <h2>Siap Untuk Pemeriksaan Kesehatan?</h2>
          <p>Hubungi kami atau daftar online untuk mendapatkan layanan terbaik</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/patient-info" className="btn btn-secondary">
              Daftar Sekarang
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
