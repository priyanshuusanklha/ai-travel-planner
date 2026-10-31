import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiCalendar, FiLogOut, FiMap } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/api';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const [tripCount, setTripCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await apiService.getUserTrips();
        setTripCount(response.data.length);
      } catch (error) {
        console.error('Failed to fetch user stats', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (!user) return null;

  return (
    <div className="container py-xl">
      <motion.div
        className="profile-container glass-strong"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="profile-header">
          <div className="profile-avatar gradient-bg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="profile-header-info">
            <h2>{user.name}</h2>
            <p className="text-secondary"><FiMail /> {user.email}</p>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h3 className="section-title">Account Details</h3>
            <div className="detail-item">
              <div className="detail-icon"><FiUser /></div>
              <div className="detail-text">
                <span className="detail-label">Full Name</span>
                <span className="detail-value">{user.name}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon"><FiMail /></div>
              <div className="detail-text">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">{user.email}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon"><FiCalendar /></div>
              <div className="detail-text">
                <span className="detail-label">Member Since</span>
                <span className="detail-value">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Just now'}
                </span>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h3 className="section-title">Travel Stats</h3>
            <div className="stats-grid">
              <div className="stat-card glass">
                <div className="stat-icon"><FiMap /></div>
                <div className="stat-info">
                  <span className="stat-value">{isLoading ? '-' : tripCount}</span>
                  <span className="stat-label">Trips Planned</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn btn-danger btn-lg w-100" onClick={logout}>
            <FiLogOut /> Sign Out
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
