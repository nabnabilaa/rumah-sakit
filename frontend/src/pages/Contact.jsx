import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contactAPI } from '../lib/api';
import './Contact.css';

export default function Contact() {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await contactAPI.get();
        setContact(response.data);
      } catch (error) {
        console.error('Error fetching contact:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchContact();
  }, []);

  if (loading) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading...</div>;

  return (
    <div className="contact-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Hubungi Kami</h1>
          <p>Kami siap membantu pertanyaan dan kebutuhan Anda</p>
        </div>
      </motion.section>

      {/* Contact Info */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {contact?.phone && (
              <motion.div
                className="contact-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="contact-icon">
                  <Phone size={32} />
                </div>
                <h3>Telepon</h3>
                <p>{contact.phone}</p>
                <p className="contact-label">Senin - Jumat, 08:00 - 17:00</p>
              </motion.div>
            )}

            {contact?.emergency_phone && (
              <motion.div
                className="contact-card urgent"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="contact-icon">
                  <Phone size={32} />
                </div>
                <h3>Darurat 24 Jam</h3>
                <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#EF4444' }}>
                  {contact.emergency_phone}
                </p>
                <p className="contact-label">Untuk situasi darurat</p>
              </motion.div>
            )}

            {contact?.email && (
              <motion.div
                className="contact-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="contact-icon">
                  <Mail size={32} />
                </div>
                <h3>Email</h3>
                <p>{contact.email}</p>
                <p className="contact-label">Respon dalam 1x24 jam</p>
              </motion.div>
            )}

            {contact?.address && (
              <motion.div
                className="contact-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="contact-icon">
                  <MapPin size={32} />
                </div>
                <h3>Lokasi</h3>
                <p>{contact.address}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Operating Hours */}
      {contact?.operating_hours && (
        <section className="section operating-hours-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Jam Operasional</h2>
            </motion.div>

            <motion.div
              className="hours-grid"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {Object.entries(contact.operating_hours).map(([key, value], index) => (
                <motion.div
                  key={key}
                  className="hours-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Clock size={20} />
                  <h4>{key.replace(/_/g, ' ').toUpperCase()}</h4>
                  <p>{value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Map */}
      {contact?.map_embed && (
        <section className="section map-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Lokasi Kami</h2>
            </motion.div>

            <motion.div
              className="map-container"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <iframe
                src={contact.map_embed}
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: 'var(--radius-xl)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Social Media */}
      {contact?.social_media && Object.keys(contact.social_media).length > 0 && (
        <section className="section social-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2>Ikuti Kami</h2>
              <p>Dapatkan update terbaru dari media sosial kami</p>
            </motion.div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {contact.social_media.instagram && (
                <a href={contact.social_media.instagram} target="_blank" rel="noopener noreferrer" className="social-btn">
                  Instagram
                </a>
              )}
              {contact.social_media.facebook && (
                <a href={contact.social_media.facebook} target="_blank" rel="noopener noreferrer" className="social-btn">
                  Facebook
                </a>
              )}
              {contact.social_media.twitter && (
                <a href={contact.social_media.twitter} target="_blank" rel="noopener noreferrer" className="social-btn">
                  Twitter
                </a>
              )}
              {contact.social_media.youtube && (
                <a href={contact.social_media.youtube} target="_blank" rel="noopener noreferrer" className="social-btn">
                  YouTube
                </a>
              )}
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
