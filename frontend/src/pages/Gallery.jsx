import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { galleryAPI } from '../lib/api';
import './Gallery.css';

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await galleryAPI.getAll();
        setGallery(response.data);
        const cats = ['all', ...new Set(response.data.map(g => g.category))];
        setCategories(cats);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const filtered = selectedCategory === 'all'
    ? gallery
    : gallery.filter(g => g.category === selectedCategory);

  return (
    <div className="gallery-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Galeri Kami</h1>
          <p>Koleksi visual fasilitas dan kegiatan rumah sakit kami</p>
        </div>
      </motion.section>

      {/* Gallery Section */}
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

          {/* Gallery Grid */}
          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem' }}>Loading...</p>
          ) : (
            <motion.div
              className="gallery-grid"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="gallery-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(item)}
                >
                  <img src={item.url} alt={item.title} />
                  <div className="gallery-overlay">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {!loading && filtered.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
              Tidak ada gambar untuk kategori ini
            </p>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="lightbox-content"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedImage.url} alt={selectedImage.title} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
