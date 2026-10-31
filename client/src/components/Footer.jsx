import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            ✈️ <span className="text-gradient-primary">Voyager AI</span>
          </Link>
          <p className="footer-tagline">
            Plan your dream trips in seconds with AI-powered itineraries tailored just for you.
          </p>
        </div>
        
        <div className="footer-copyright">
          &copy; {currentYear} Voyager AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
