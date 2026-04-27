import { useState, useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { emergencyBannerAPI } from '../lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import './EmergencyBanner.css';

export default function EmergencyBanner() {
  const [banner, setBanner] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const response = await emergencyBannerAPI.get();
        if (response.data && response.data.is_active && !dismissed) {
          setBanner(response.data);
        }
      } catch (error) {
        console.error('Error fetching emergency banner:', error);
      }
    };
    fetchBanner();
  }, [dismissed]);

  if (!banner || dismissed) return null;

  const getBannerStyle = () => {
    if (banner.type === 'danger') return 'banner-danger';
    if (banner.type === 'warning') return 'banner-warning';
    return 'banner-info';
  };

  return (
    <AnimatePresence>
      <motion.div
        className={`emergency-banner ${getBannerStyle()}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="banner-container">
          <div className="banner-content">
            <AlertTriangle size={20} className="banner-icon" />
            <p className="banner-message">{banner.message}</p>
          </div>
          <button
            className="banner-close"
            onClick={() => setDismissed(true)}
            aria-label="Close banner"
          >
            <X size={20} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
