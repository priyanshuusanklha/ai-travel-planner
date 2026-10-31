import { FiEye, FiShare2, FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './TripCard.css';

const TripCard = ({ trip, onDelete }) => {
  const navigate = useNavigate();
  const { _id, destination, startDate, endDate, travelStyle, budget, travelers, shareId, itinerary } = trip;
  
  const getStyleColor = () => {
    switch(travelStyle?.toLowerCase()) {
      case 'adventure': return 'linear-gradient(to right, #ef4444, #f97316)';
      case 'relaxation': return 'linear-gradient(to right, #3b82f6, #06b6d4)';
      case 'cultural': return 'linear-gradient(to right, #8b5cf6, #d946ef)';
      case 'foodie': return 'linear-gradient(to right, #f59e0b, #ef4444)';
      case 'family': return 'linear-gradient(to right, #10b981, #34d399)';
      case 'romantic': return 'linear-gradient(to right, #ec4899, #f472b6)';
      default: return 'var(--gradient-primary)';
    }
  };

  const handleView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate('/itinerary', {
      state: {
        itinerary,
        tripData: { destination, startDate, endDate, travelStyle, budget, travelers }
      }
    });
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (shareId) {
      const url = `${window.location.origin}/shared/${shareId}`;
      navigator.clipboard.writeText(url);
      toast.success('Share link copied to clipboard!');
    }
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this trip?')) {
      onDelete(_id);
    }
  };

  return (
    <div className="trip-card glass" onClick={handleView} style={{ cursor: 'pointer' }}>
      <div 
        className="trip-card-header"
        style={{ background: getStyleColor() }}
      ></div>
      
      <div className="trip-card-content">
        <h3 className="trip-destination">{destination}</h3>
        <p className="trip-dates">
          {new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </p>
        
        <div className="trip-badges">
          <span className="badge badge-style">{travelStyle || 'Mixed'}</span>
          <span className="badge badge-budget">{budget || 'Moderate'}</span>
          <span className="badge badge-travelers">{travelers} {travelers > 1 ? 'Travelers' : 'Traveler'}</span>
        </div>
      </div>
      
      <div className="trip-card-actions">
        <div className="action-btn-group">
          <button className="action-btn btn-view" onClick={handleView} title="View Itinerary">
            <FiEye /> View
          </button>
        </div>
        <div className="action-btn-group">
          <button className="action-btn btn-share" onClick={handleShare} title="Share Trip">
            <FiShare2 />
          </button>
          <button className="action-btn btn-delete" onClick={handleDelete} title="Delete Trip">
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TripCard;
