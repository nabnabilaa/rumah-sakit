import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { serviceAPI } from '../lib/api';
import './Services.css';

export default function Services() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await serviceAPI.getAll();
        setServices(response.data);
        const cats = ['all', ...new Set(response.data.map(s => s.category))];
        setCategories(cats);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory);

  return (
    <div className="services-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Layanan Kami</h1>
          <p>Berbagai layanan kesehatan berkualitas internasional</p>
        </div>
      </motion.section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          {/* Category Filter */}
          <motion.div
            className="category-filter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'all' ? 'Semua' : cat}
              </button>
            ))}
          </motion.div>

          {/* Services Grid */}
          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem' }}>Loading...</p>
          ) : (
            <div className="services-full-grid">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  className="service-full-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <div className="service-icon-large">{service.icon || '🏥'}</div>
                  <h3>{service.name}</h3>
                  <p className="service-category">{service.category}</p>
                  <p className="service-description">{service.description}</p>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && filteredServices.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
              Tidak ada layanan untuk kategori ini
            </p>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-choose">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Mengapa Memilih Kami?</h2>
            <p>Komitmen kami terhadap keunggulan layanan kesehatan</p>
          </motion.div>

          <div className="why-choose-grid">
            {['Teknologi Terkini', 'Tim Profesional', 'Fasilitas Modern', 'Pelayanan 24 Jam'].map((item, index) => (
              <motion.div
                key={item}
                className="why-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="why-icon">{index + 1}</div>
                <h4>{item}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
