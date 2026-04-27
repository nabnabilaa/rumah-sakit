import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqAPI } from '../lib/api';
import './FAQ.css';

export default function FAQ() {
  const [faqs, setFAQs] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFAQ = async () => {
      try {
        const response = await faqAPI.getAll();
        setFAQs(response.data);
      } catch (error) {
        console.error('Error fetching FAQ:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQ();
  }, []);

  return (
    <div className="faq-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Pertanyaan Umum (FAQ)</h1>
          <p>Cari jawaban untuk pertanyaan Anda di sini</p>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container faq-container">
          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem' }}>Loading...</p>
          ) : (
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  className={`faq-item ${expandedId === faq.id ? 'expanded' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <button
                    className="faq-question"
                    onClick={() =>
                      setExpandedId(expandedId === faq.id ? null : faq.id)
                    }
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={24}
                      className={`chevron ${expandedId === faq.id ? 'rotated' : ''}`}
                    />
                  </button>
                  <motion.div
                    className="faq-answer"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: expandedId === faq.id ? 1 : 0,
                      height: expandedId === faq.id ? 'auto' : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && faqs.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
              Tidak ada FAQ tersedia
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section faq-cta">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Pertanyaan Anda Tidak Terjawab?</h2>
            <p>Hubungi tim customer service kami</p>
            <button className="btn btn-primary">Hubungi Kami</button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
