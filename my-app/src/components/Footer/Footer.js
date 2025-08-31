import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const openLink = (url) => () => window.open(url, '_blank', 'noopener,noreferrer');

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            SortSync Visualizer
          </div>
          <p className="footer-description">
            Master algorithms through beautiful visualizations. Experience the power of 
            sorting algorithms and optimal binary search trees in an interactive learning environment.
          </p>
          <div className="social-icons">
            <button type="button" className="icon-link" aria-label="Twitter" onClick={openLink('https://twitter.com/')}> 
              <FontAwesomeIcon icon={faTwitter} />
            </button>
            <button type="button" className="icon-link" aria-label="Facebook" onClick={openLink('https://facebook.com/')}> 
              <FontAwesomeIcon icon={faFacebook} />
            </button>
            <button type="button" className="icon-link" aria-label="Instagram" onClick={openLink('https://instagram.com/')}> 
              <FontAwesomeIcon icon={faInstagram} />
            </button>
          </div>
          <div className="copyright">
            <p className='p1'>
              &copy; {new Date().getFullYear()} SortSync Visualizer. Built for algorithm enthusiasts.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
