import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSave, FiShare2, FiPlus, FiMapPin, FiClock, FiDollarSign, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/api';
import './ItineraryPage.css';

const ItineraryPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [itinerary, setItinerary] = useState(null);
  const [tripData, setTripData] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedTrip, setSavedTrip] = useState(null);

  useEffect(() => {
    if (location.state?.itinerary && location.state?.tripData) {
      setItinerary(location.state.itinerary);
      setTripData(location.state.tripData);
    } else {
      navigate('/planner');
    }
  }, [location, navigate]);

  if (!itinerary || !tripData) return null;

  const handleSave = async () => {
    if (!user) {
      toast.error('Please login to save trips');
      navigate('/login', { state: { from: '/itinerary' } });
      return;
    }

    setIsSaving(true);
    try {
      const response = await apiService.saveTrip({
        ...tripData,
        itinerary
      });
      setSavedTrip(response.data);
      setIsSaved(true);
      toast.success('Trip saved to your dashboard!');
    } catch (error) {
      console.error('Save error:', error);
      toast.error(error.response?.data?.message || 'Failed to save trip');
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = () => {
    if (savedTrip?.shareId) {
      const url = `${window.location.origin}/shared/${savedTrip.shareId}`;
      navigator.clipboard.writeText(url);
      toast.success('Share link copied to clipboard!');
    }
  };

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
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="itinerary-page pb-xl">
      {/* Header Banner */}
      <div className="itinerary-hero">
        <div className="container">
          <div className="hero-content-flex">
            <div>
              <h1 className="dest-title text-gradient">{itinerary.destination || tripData.destination}</h1>
              <p className="dest-dates">
                {new Date(tripData.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - 
                {new Date(tripData.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              {itinerary.summary && (
                <p className="dest-summary">{itinerary.summary}</p>
              )}
              <div className="trip-badges mt-2">
                <span className="badge badge-style">{tripData.travelStyle}</span>
                <span className="badge badge-budget">{tripData.budget}</span>
                <span className="badge badge-travelers">{tripData.travelers} Travelers</span>
                {itinerary.bestTimeToVisit && (
                  <span className="badge badge-info">Best: {itinerary.bestTimeToVisit}</span>
                )}
              </div>
            </div>
            
            <div className="hero-actions">
              {!isSaved ? (
                <button className="btn btn-primary" onClick={handleSave} disabled={isSaving}>
                  <FiSave /> {isSaving ? 'Saving...' : 'Save Trip'}
                </button>
              ) : (
                <>
                  <button className="btn btn-primary" disabled style={{ opacity: 0.7 }}>
                    <FiCheck /> Saved
                  </button>
                  <button className="btn btn-secondary" onClick={handleShare}>
                    <FiShare2 /> Share
                  </button>
                </>
              )}
              <button className="btn btn-secondary" onClick={() => navigate('/planner')}>
                <FiPlus /> New Trip
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-xl">
        <div className="itinerary-grid">
          
          {/* Main Content: Timeline */}
          <div className="timeline-section">
            <h2 className="section-title">Your Itinerary</h2>
            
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

            {/* Hotels Section */}
            {itinerary.hotels && itinerary.hotels.length > 0 && (
              <motion.div 
                className="section-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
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
              </motion.div>
            )}

            {/* Restaurants Section */}
            {itinerary.restaurants && itinerary.restaurants.length > 0 && (
              <motion.div 
                className="section-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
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
              </motion.div>
            )}

            {/* Tips Sections */}
            <div className="tips-grid">
              {itinerary.packingList && itinerary.packingList.length > 0 && (
                <motion.div 
                  className="tips-card glass-strong"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3>🎒 Packing List</h3>
                  <div className="tags-list">
                    {itinerary.packingList.map((item, idx) => (
                      <span key={idx} className="tag">{item}</span>
                    ))}
                  </div>
                </motion.div>
              )}

              {itinerary.culturalTips && itinerary.culturalTips.length > 0 && (
                <motion.div 
                  className="tips-card glass-strong"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3>💡 Cultural Tips</h3>
                  <ul className="tips-list">
                    {itinerary.culturalTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {itinerary.transportationTips && itinerary.transportationTips.length > 0 && (
                <motion.div 
                  className="tips-card glass-strong"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3>🚗 Transportation Tips</h3>
                  <ul className="tips-list">
                    {itinerary.transportationTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar-section">
            {/* Budget Overview */}
            <motion.div 
              className="budget-overview glass-strong mb-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3>Estimated Budget</h3>
              <div className="total-budget">{itinerary.totalEstimatedCost || 'N/A'}</div>
              <div className="currency-note">{itinerary.currency || ''}</div>
              
              {itinerary.budgetBreakdown && (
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
              )}
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ItineraryPage;
