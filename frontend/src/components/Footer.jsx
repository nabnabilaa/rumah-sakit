import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { contactAPI } from '../lib/api';
import './Footer.css';

export default function Footer() {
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

  if (loading) return null;

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* About Section */}
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-badge">RS</div>
                <div>
                  <h3>RS Sehat Sentosa</h3>
                  <p>Kesehatan Anda Prioritas Kami</p>
                </div>
              </div>
              <p className="footer-description">
                Rumah sakit terdepan memberikan layanan kesehatan berkualitas internasional
                dengan sentuhan kemanusiaan dan teknologi terkini.
              </p>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Navigasi Cepat</h4>
              <ul className="footer-links">
                <li><Link to="/">Beranda</Link></li>
                <li><Link to="/about">Tentang Kami</Link></li>
                <li><Link to="/services">Layanan</Link></li>
                <li><Link to="/doctors">Dokter</Link></li>
                <li><Link to="/contact">Kontak</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h4>Layanan Kami</h4>
              <ul className="footer-links">
                <li><Link to="/services">Rawat Jalan</Link></li>
                <li><Link to="/services">Rawat Inap</Link></li>
                <li><Link to="/services">Gawat Darurat</Link></li>
                <li><Link to="/services">Laboratorium</Link></li>
                <li><Link to="/services">Radiologi</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            {contact && (
              <div className="footer-section">
                <h4>Hubungi Kami</h4>
                <div className="contact-items">
                  {contact.address && (
                    <div className="contact-item">
                      <MapPin size={20} />
                      <div>
                        <p className="label">Alamat</p>
                        <p className="value">{contact.address}</p>
                      </div>
                    </div>
                  )}
                  {contact.phone && (
                    <div className="contact-item">
                      <Phone size={20} />
                      <div>
                        <p className="label">Telepon</p>
                        <p className="value">{contact.phone}</p>
                      </div>
                    </div>
                  )}
                  {contact.emergency_phone && (
                    <div className="contact-item">
                      <Phone size={20} />
                      <div>
                        <p className="label">Darurat</p>
                        <p className="value">{contact.emergency_phone}</p>
                      </div>
                    </div>
                  )}
                  {contact.email && (
                    <div className="contact-item">
                      <Mail size={20} />
                      <div>
                        <p className="label">Email</p>
                        <p className="value">{contact.email}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Social Media & Bottom */}
          <div className="footer-bottom">
            <div className="social-links">
              {contact?.social_media?.instagram && (
                <a href={contact.social_media.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram size={20} />
                </a>
              )}
              {contact?.social_media?.facebook && (
                <a href={contact.social_media.facebook} target="_blank" rel="noopener noreferrer">
                  <Facebook size={20} />
                </a>
              )}
              {contact?.social_media?.twitter && (
                <a href={contact.social_media.twitter} target="_blank" rel="noopener noreferrer">
                  <Twitter size={20} />
                </a>
              )}
              {contact?.social_media?.youtube && (
                <a href={contact.social_media.youtube} target="_blank" rel="noopener noreferrer">
                  <Youtube size={20} />
                </a>
              )}
            </div>

            <div className="footer-legal">
              <Link to="/faq">FAQ</Link>
              <Link to="/terms">Syarat & Ketentuan</Link>
              <p>&copy; 2024 RS Sehat Sentosa. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
