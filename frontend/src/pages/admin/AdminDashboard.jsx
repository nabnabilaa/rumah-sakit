import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, FileText, Image, HelpCircle, AlertCircle, MapPin } from 'lucide-react';
import { statsAPI } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await statsAPI.getAdminStats();
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = stats ? [
    { icon: Users, label: 'Dokter', value: stats.doctors, link: '/admin/doctors', color: '#0EA5E9' },
    { icon: AlertCircle, label: 'Layanan', value: stats.services, link: '/admin/services', color: '#EF4444' },
    { icon: FileText, label: 'Artikel', value: stats.articles, link: '/admin/articles', color: '#22C55E' },
    { icon: Image, label: 'Galeri', value: stats.gallery, link: '/admin/gallery', color: '#F59E0B' },
    { icon: HelpCircle, label: 'FAQ', value: stats.faq, link: '/admin/faq', color: '#8B5CF6' },
    { icon: MapPin, label: 'Pendaftaran', value: stats.registrations, link: '/admin/doctors', color: '#EC4899' },
  ] : [];

  const menuItems = [
    { icon: Users, label: 'Dokter', path: '/admin/doctors' },
    { icon: AlertCircle, label: 'Layanan', path: '/admin/services' },
    { icon: FileText, label: 'Artikel', path: '/admin/articles' },
    { icon: Image, label: 'Galeri', path: '/admin/gallery' },
    { icon: HelpCircle, label: 'FAQ', path: '/admin/faq' },
    { icon: MapPin, label: 'Kontak', path: '/admin/contact' },
  ];

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Dashboard Admin</h1>
          <p>Kelola konten website RS Sehat Sentosa</p>
        </motion.div>

        {/* Stats Cards */}
        {loading ? (
          <p className="loading-text">Loading...</p>
        ) : (
          <motion.div
            className="stats-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {statCards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <Link key={card.label} to={card.link}>
                  <motion.div
                    className="stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  >
                    <div className="stat-icon" style={{ backgroundColor: `${card.color}20`, color: card.color }}>
                      <IconComponent size={28} />
                    </div>
                    <div className="stat-content">
                      <p className="stat-label">{card.label}</p>
                      <p className="stat-value">{card.value}</p>
                    </div>
                    <div className="stat-indicator" style={{ backgroundColor: card.color }} />
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>
        )}

        {/* Menu Items */}
        <motion.div
          className="admin-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2>Kelola Konten</h2>
          <div className="menu-grid">
            {menuItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    className="menu-item"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconComponent size={32} />
                    <span>{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
