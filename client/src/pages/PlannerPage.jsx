import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';
import apiService from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './PlannerPage.css';

const INTERESTS = [
  'Museums', 'Beaches', 'Hiking', 'Nightlife', 
  'Shopping', 'Photography', 'History', 'Nature', 
  'Art', 'Music', 'Sports', 'Wellness'
];

const STYLES = [
  { id: 'adventure', label: 'Adventure 🏔️' },
  { id: 'relaxation', label: 'Relaxation 🏖️' },
  { id: 'cultural', label: 'Cultural 🏛️' },
  { id: 'foodie', label: 'Foodie 🍜' },
  { id: 'family', label: 'Family 👨‍👩‍👧‍👦' },
  { id: 'romantic', label: 'Romantic 💑' }
];

const BUDGETS = [
  { id: 'budget', label: 'Budget', icon: '💵', desc: 'Hostels & street food' },
  { id: 'moderate', label: 'Moderate', icon: '💰', desc: '3-star hotels & dining' },
  { id: 'luxury', label: 'Luxury', icon: '💎', desc: '5-star & fine dining' }
];

const PlannerPage = () => {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: 'moderate',
    travelStyle: 'cultural',
    travelers: 2,
    interests: []
  });

  const handleInterestToggle = (interest) => {
    setFormData(prev => {
      const current = prev.interests;
      if (current.includes(interest)) {
        return { ...prev, interests: current.filter(i => i !== interest) };
      }
      return { ...prev, interests: [...current, interest] };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.destination || !formData.startDate || !formData.endDate) {
      toast.error('Please fill in destination and dates');
      return;
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end <= start) {
      toast.error('End date must be after start date');
      return;
    }

    setIsGenerating(true);
    
    try {
      const response = await apiService.generateTrip({
        destination: formData.destination,
        startDate: formData.startDate,
        endDate: formData.endDate,
        budget: formData.budget,
        travelStyle: formData.travelStyle,
        travelers: formData.travelers,
        interests: formData.interests.length > 0 ? formData.interests : ['General sightseeing']
      });

      const itinerary = response.data;

      navigate('/itinerary', { 
        state: { 
          itinerary,
          tripData: {
            destination: formData.destination,
            startDate: formData.startDate,
            endDate: formData.endDate,
            budget: formData.budget,
            travelStyle: formData.travelStyle,
            travelers: formData.travelers,
            interests: formData.interests
          }
        } 
      });
    } catch (error) {
      console.error('Generation error:', error);
      const msg = error.response?.data?.message || 'Failed to generate itinerary. Please check your API key and try again.';
      toast.error(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  if (isGenerating) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container py-xl">
      <motion.div 
        className="planner-container glass-strong"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="planner-header">
          <h2>Plan Your <span className="text-gradient">Dream Trip</span></h2>
          <p>Fill in the details below and let our AI craft the perfect itinerary.</p>
        </div>

        <form onSubmit={handleSubmit} className="planner-form">
          {/* Destination & Dates */}
          <div className="form-section">
            <div className="input-group">
              <label className="input-label">Where are you going?</label>
              <div className="input-with-icon">
                <FiMapPin className="input-icon" />
                <input 
                  type="text" 
                  className="input-field pl-icon" 
                  placeholder="e.g. Tokyo, Japan"
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                />
              </div>
            </div>

            <div className="dates-row">
              <div className="input-group flex-1">
                <label className="input-label">Start Date</label>
                <div className="input-with-icon">
                  <FiCalendar className="input-icon" />
                  <input 
                    type="date" 
                    className="input-field pl-icon" 
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="input-group flex-1">
                <label className="input-label">End Date</label>
                <div className="input-with-icon">
                  <FiCalendar className="input-icon" />
                  <input 
                    type="date" 
                    className="input-field pl-icon" 
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Budget */}
          <div className="form-section">
            <label className="input-label">What's your budget?</label>
            <div className="budget-cards">
              {BUDGETS.map(b => (
                <div 
                  key={b.id}
                  className={`budget-card glass ${formData.budget === b.id ? 'selected' : ''}`}
                  onClick={() => setFormData({...formData, budget: b.id})}
                >
                  <div className="budget-icon">{b.icon}</div>
                  <h4>{b.label}</h4>
                  <p>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Travel Style & Travelers */}
          <div className="form-section">
            <div className="style-travelers-row">
              <div className="flex-2">
                <label className="input-label">Travel Style</label>
                <div className="pill-group">
                  {STYLES.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      className={`pill-btn ${formData.travelStyle === s.id ? 'active' : ''}`}
                      onClick={() => setFormData({...formData, travelStyle: s.id})}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 travelers-input">
                <label className="input-label">Travelers</label>
                <div className="number-input glass">
                  <button type="button" onClick={() => setFormData({...formData, travelers: Math.max(1, formData.travelers - 1)})}>-</button>
                  <span><FiUsers /> {formData.travelers}</span>
                  <button type="button" onClick={() => setFormData({...formData, travelers: Math.min(10, formData.travelers + 1)})}>+</button>
                </div>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="form-section">
            <label className="input-label">Interests (Select multiple)</label>
            <div className="pill-group interests-group">
              {INTERESTS.map(interest => (
                <button
                  key={interest}
                  type="button"
                  className={`pill-btn pill-sm ${formData.interests.includes(interest) ? 'active' : ''}`}
                  onClick={() => handleInterestToggle(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div className="submit-section">
            <button type="submit" className="btn btn-accent btn-lg w-100 generate-btn">
              ✨ Generate My Itinerary
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PlannerPage;
