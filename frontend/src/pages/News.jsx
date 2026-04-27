import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { articleAPI } from '../lib/api';
import './News.css';

export default function News() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await articleAPI.getAll();
        setArticles(response.data);
        const cats = ['all', ...new Set(response.data.map(a => a.category))];
        setCategories(cats);
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const filtered = selectedCategory === 'all'
    ? articles
    : articles.filter(a => a.category === selectedCategory);

  return (
    <div className="news-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Berita & Artikel</h1>
          <p>Informasi kesehatan terbaru dan tips hidup sehat</p>
        </div>
      </motion.section>

      {/* Category Filter */}
      <section className="section">
        <div className="container">
          <motion.div
            className="category-filter news-filter"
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

          {/* Articles List */}
          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem' }}>Loading...</p>
          ) : (
            <div className="articles-list">
              {filtered.map((article, index) => (
                <motion.article
                  key={article.id}
                  className="article-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <img src={article.image} alt={article.title} className="article-thumbnail" />
                  <div className="article-body">
                    <div className="article-meta">
                      <span className="article-category">{article.category}</span>
                      <span className="article-date">
                        {new Date(article.published_at).toLocaleDateString('id-ID', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <h3 className="article-title">{article.title}</h3>
                    <p className="article-excerpt">{article.excerpt}</p>
                    <div className="article-footer">
                      <span className="article-author">Oleh {article.author}</span>
                      <a href="#read-more" className="read-more">Baca Selengkapnya →</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
              Tidak ada artikel untuk kategori ini
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
