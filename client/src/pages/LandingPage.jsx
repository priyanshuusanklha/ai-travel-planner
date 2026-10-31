import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-elements">
          <div className="glow-orb orb-1"></div>
          <div className="glow-orb orb-2"></div>
          <div className="glow-orb orb-3"></div>
        </div>
        
        <div className="floating-emojis">
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="emoji e1">✈️</motion.div>
          <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="emoji e2">🌍</motion.div>
          <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="emoji e3">🗼</motion.div>
          <motion.div animate={{ y: [0, 25, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="emoji e4">🏔️</motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="emoji e5">🌴</motion.div>
        </div>

        <div className="container hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">
              Explore the World with <br/>
              <span className="text-gradient">AI-Powered Travel</span>
            </h1>
            <p className="hero-subtitle">
              Stop stressing over spreadsheets. Our AI analyzes millions of data points to craft the perfect personalized itinerary in seconds.
            </p>
            <div className="hero-ctas">
              <Link to="/planner" className="btn btn-primary btn-lg">Start Planning</Link>
              <a href="#features" className="btn btn-secondary btn-lg">Learn More</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <h2>Travel Smarter, Not Harder</h2>
          </motion.div>

          <div className="features-grid">
            <motion.div 
              className="feature-card glass-strong"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="feature-icon">🤖</div>
              <h3>AI-Powered Plans</h3>
              <p>Hyper-personalized itineraries based on your unique interests, travel style, and pace.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card glass-strong"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="feature-icon">💰</div>
              <h3>Smart Budgeting</h3>
              <p>Maximize your experience within your budget constraints with AI cost estimations.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card glass-strong"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="feature-icon">🌍</div>
              <h3>Global Coverage</h3>
              <p>From hidden gems in Kyoto to the bustling streets of Rome, go anywhere.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <h2>How It Works</h2>
          </motion.div>

          <div className="steps-container">
            <div className="steps-line"></div>
            
            <motion.div 
              className="step"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="step-number gradient-bg">1</div>
              <div className="step-content glass">
                <h3>Choose Destination</h3>
                <p>Tell us where you want to go, when, and who you're traveling with.</p>
              </div>
            </motion.div>

            <motion.div 
              className="step"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="step-number gradient-bg">2</div>
              <div className="step-content glass">
                <h3>AI Generates</h3>
                <p>Our AI processes your preferences to create a day-by-day plan.</p>
              </div>
            </motion.div>

            <motion.div 
              className="step"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="step-number gradient-bg">3</div>
              <div className="step-content glass">
                <h3>Start Adventure</h3>
                <p>Review, tweak, share with friends, and start exploring!</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-card glass-strong"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to plan your next adventure?</h2>
            <p>Join thousands of travelers who have revolutionized how they explore.</p>
            <Link to="/planner" className="btn btn-primary btn-lg mt-2">Start Planning Now ✨</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
