import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiDollarSign } from 'react-icons/fi';
import apiService from '../services/api';
import './SharedTripPage.css';

const SharedTripPage = () => {
  const { shareId } = useParams();
  const [trip, setTrip] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchSharedTrip = async () => {
      try {
        const response = await apiService.getSharedTrip(shareId);
        setTrip(response.data);
      } catch (err) {
        console.error('Error fetching shared trip:', err);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    if (shareId) {
      fetchSharedTrip();
    } else {
      setError(true);
      setIsLoading(false);
    }
  }, [shareId]);

  if (isLoading) {
    return (
      <div className="container dashboard-loading">
        <div className="spinner-container">
          <div className="spinner-ring"></div>
        </div>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="container py-xl text-center">
        <motion.div 
          className="empty-state glass-strong"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-emoji">🤷‍♂️</div>
          <h3>Trip Not Found</h3>
          <p>This shared trip link might be invalid or has expired.</p>
          <Link to="/" className="btn btn-primary mt-2">Go to Home</Link>
        </motion.div>
      </div>
    );
  }

  const itinerary = trip.itinerary || {};

  const getTimeIcon = (time) => {
    const t = (time || '').toLowerCase();
    if (t.includes('morning')) return '☀️';
    if (t.includes('afternoon')) return '🌤️';
    if (t.includes('evening') || t.includes('night')) return '🌙';
    return '🕐';
  };

  const getTimeClass = (time) => {
    const t = (time || '').toLowerCase();
    if (t.includes('morning')) return 'time-morning';
    if (t.includes('afternoon')) return 'time-afternoon';
    if (t.includes('evening') || t.includes('night')) return 'time-evening';
    return 'time-morning';
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="shared-trip-page pb-xl">
      <div className="shared-banner">
        <div className="container">
          ✨ You're viewing a shared itinerary
        </div>
      </div>
      
      <div className="itinerary-hero">
        <div className="container">
          <div className="hero-content-flex">
            <div>
              <h1 className="dest-title text-gradient">{trip.destination}</h1>
              <p className="dest-dates">
                {new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              {itinerary.summary && (
                <p className="dest-summary">{itinerary.summary}</p>
              )}
              <div className="trip-badges mt-2">
                <span className="badge badge-style">{trip.travelStyle}</span>
                <span className="badge badge-budget">{trip.budget}</span>
                <span className="badge badge-travelers">{trip.travelers} Travelers</span>
              </div>
            </div>
            
            <div className="hero-actions">
              <Link to="/planner" className="btn btn-primary">
                Create Your Own
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-xl">
        <div className="itinerary-grid">
          
          <div className="timeline-section">
            <h2 className="section-title">The Itinerary</h2>
            
            {itinerary.days && itinerary.days.map((day) => (
              <motion.div 
                key={day.day} 
                className="day-container"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                variants={container}
              >
                <div className="day-header">
                  <div className="day-badge gradient-bg">Day {day.day}</div>
                  <div>
                    <h3>{day.title}</h3>
                  </div>
                </div>

                <div className="activities-list">
                  {day.activities && day.activities.map((activity, aIdx) => (
                    <motion.div key={aIdx} variants={item} className={`activity-card glass ${getTimeClass(activity.time)}`}>
                      <div className="activity-time">{getTimeIcon(activity.time)} {activity.time}</div>
                      <div className="activity-details">
                        <h4>{activity.activity}</h4>
                        <div className="activity-meta">
                          <span><FiMapPin /> {activity.location}</span>
                          {activity.duration && <span><FiClock /> {activity.duration}</span>}
                          {activity.estimatedCost && <span><FiDollarSign /> {activity.estimatedCost}</span>}
                        </div>
                        {activity.tips && (
                          <div className="activity-tip">💡 <strong>Tip:</strong> {activity.tips}</div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Hotels */}
            {itinerary.hotels && itinerary.hotels.length > 0 && (
              <div className="section-block">
                <h2 className="section-title">🏨 Where to Stay</h2>
                <div className="cards-grid">
                  {itinerary.hotels.map((hotel, idx) => (
                    <div key={idx} className="hotel-card glass">
                      <div className={`hotel-card-header gradient-bg-${hotel.tier || 'moderate'}`}></div>
                      <div className="hotel-content">
                        <h4>{hotel.name}</h4>
                        <div className="hotel-meta">
                          <span className="badge badge-budget">{hotel.tier}</span>
                          <span>⭐ {hotel.rating}</span>
                        </div>
                        <p className="hotel-desc">{hotel.description}</p>
                        <div className="hotel-price">{hotel.priceRange}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Restaurants */}
            {itinerary.restaurants && itinerary.restaurants.length > 0 && (
              <div className="section-block">
                <h2 className="section-title">🍽️ Where to Eat</h2>
                <div className="cards-grid">
                  {itinerary.restaurants.map((rest, idx) => (
                    <div key={idx} className="restaurant-card glass">
                      <div className="restaurant-content">
                        <h4>{rest.name}</h4>
                        <div className="restaurant-meta">
                          <span className="badge badge-style">{rest.cuisine}</span>
                          <span className="price-range">{rest.priceRange}</span>
                        </div>
                        <p className="restaurant-desc">{rest.description}</p>
                        {rest.mustTry && (
                          <div className="must-try">🌟 <strong>Must try:</strong> {rest.mustTry}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="sidebar-section">
            {itinerary.budgetBreakdown && (
              <motion.div 
                className="budget-overview glass-strong mb-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h3>Estimated Budget</h3>
                <div className="total-budget">{itinerary.totalEstimatedCost || 'N/A'}</div>
                <div className="budget-bars">
                  <div className="budget-item">
                    <div className="budget-item-header">
                      <span>🏨 Accommodation</span>
                      <span>{itinerary.budgetBreakdown.accommodation}</span>
                    </div>
                    <div className="progress-bg"><div className="progress-fill fill-indigo" style={{width: '40%'}}></div></div>
                  </div>
                  <div className="budget-item">
                    <div className="budget-item-header">
                      <span>🍽️ Food</span>
                      <span>{itinerary.budgetBreakdown.food}</span>
                    </div>
                    <div className="progress-bg"><div className="progress-fill fill-orange" style={{width: '30%'}}></div></div>
                  </div>
                  <div className="budget-item">
                    <div className="budget-item-header">
                      <span>🎯 Activities</span>
                      <span>{itinerary.budgetBreakdown.activities}</span>
                    </div>
                    <div className="progress-bg"><div className="progress-fill fill-teal" style={{width: '20%'}}></div></div>
                  </div>
                  <div className="budget-item">
                    <div className="budget-item-header">
                      <span>🚗 Transport</span>
                      <span>{itinerary.budgetBreakdown.transportation}</span>
                    </div>
                    <div className="progress-bg"><div className="progress-fill fill-pink" style={{width: '10%'}}></div></div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default SharedTripPage;
