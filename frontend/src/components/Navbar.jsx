import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/about' },
    { label: 'Layanan', href: '/services' },
    { label: 'Dokter', href: '/doctors' },
    { label: 'Info Pasien', href: '/patient-info' },
    { label: 'Berita', href: '/news' },
    { label: 'Galeri', href: '/gallery' },
    { label: 'Program CSR', href: '/csr' },
    { label: 'Kontak', href: '/contact' },
  ];

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="brand-logo">RS</div>
          <div className="brand-text">
            <div className="brand-name">RS Sehat Sentosa</div>
            <div className="brand-tagline">Kesehatan Anda Prioritas Kami</div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          {navItems.map((item) => (
            <Link key={item.href} to={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>

        {/* Auth Section */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="auth-dropdown">
              <button className="user-badge">
                {user?.username}
              </button>
              <div className="dropdown-menu">
                <Link to="/admin/dashboard" className="dropdown-item">
                  <LayoutDashboard size={18} />
                  Admin Panel
                </Link>
                <button onClick={logout} className="dropdown-item logout">
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/admin/login" className="btn btn-primary">
              Admin Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="mobile-nav-link"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mobile-auth">
            {isAuthenticated ? (
              <>
                <Link to="/admin/dashboard" className="btn btn-secondary w-full">
                  Admin Panel
                </Link>
                <button onClick={logout} className="btn btn-danger w-full mt-2">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/admin/login" className="btn btn-primary w-full">
                Admin Login
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
