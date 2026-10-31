import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import apiService from '../services/api';
import TripCard from '../components/TripCard';
import './DashboardPage.css';

const DashboardPage = () => {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await apiService.getUserTrips();
        setTrips(response.data);
      } catch (error) {
        console.error('Error fetching trips:', error);
        toast.error('Failed to load trips');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const handleDelete = async (id) => {
    try {
      await apiService.deleteTrip(id);
      setTrips(trips.filter(trip => trip._id !== id));
      toast.success('Trip deleted');
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete trip');
    }
  };

  if (isLoading) {
    return (
      <div className="container dashboard-loading">
        <div className="spinner-container">
          <div className="spinner-ring"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-xl">
      <div className="dashboard-header">
        <div>
          <h2>My <span className="text-gradient">Trips</span> {trips.length > 0 && <span className="trip-count">{trips.length}</span>}</h2>
          <p className="dashboard-subtitle">Manage your upcoming adventures</p>
        </div>
        <Link to="/planner" className="btn btn-primary">
          <FiPlus /> New Trip
        </Link>
      </div>

      {trips.length === 0 ? (
        <motion.div 
          className="empty-state glass-strong"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-emoji">🌍</div>
          <h3>No trips planned yet</h3>
          <p>Your dashboard is looking a bit empty. Let's fix that!</p>
          <Link to="/planner" className="btn btn-accent mt-2">Start Planning</Link>
        </motion.div>
      ) : (
        <div className="trips-grid">
          <AnimatePresence>
            {trips.map((trip, idx) => (
              <motion.div
                key={trip._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <TripCard trip={trip} onDelete={handleDelete} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
