import React, { useState } from 'react';
import rnxgLogo from '../assets/WHITE  RNXG LOGO 4.svg';
import './Footer.css';

const YoutubeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
  </svg>
);

const GithubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <rect x="2" y="2" width="20" height="20" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.745L2.882 21.75H.574l7.72-8.835L0 2.25h6.598l4.796 6.347L15.968 2.25h.276zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() === '') return;
    
    // Simulate API call
    console.log(`Subscribed: ${email}`);
    setSubscribed(true);
    setEmail('');
    
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="rnxg-footer">
      <div className="rnxg-footer-container">
        
        {/* Top Section */}
        <div className="rnxg-footer-top">
          {/* Brand Logo Text */}
          <div className="rnxg-footer-brand">
            <span className="brand-team">TEAM</span>
            <h1 className="brand-rnxg">RNXG</h1>
          </div>

          {/* Subscription and Logo Badge */}
          <div className="rnxg-footer-actions">
            <div className="subscription-container">
                {/* Circular Logo Badge */}
                <div className="logo-badge-container">
                  <img src={rnxgLogo} alt="Robotics for Next Generation Badge" className="rnxg-logo-badge" />
                </div>
              <div className="subscription-header">
                <h3 className="subscription-title">Get In Touch !</h3>
              </div>
              <form onSubmit={handleSubscribe} className="subscription-form">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="subscription-input"
                  required
                />
                <button type="submit" className="subscription-button">
                  {subscribed ? 'THANK YOU!' : 'SUBSCRIBE'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="rnxg-footer-social">
          <a href="https://www.youtube.com/@rnxg_sggs" className="social-icon-btn">
            <YoutubeIcon />
          </a>

          <a href="#" className="social-icon-btn">
            <LinkedinIcon />
          </a>

          <a href="#" className="social-icon-btn">
            <GithubIcon />
          </a>

          <a href="#" className="social-icon-btn">
            <InstagramIcon />
          </a>

          <a href="#" className="social-icon-btn">
            <LocationIcon />
          </a>

          <a href="#" className="social-icon-btn">
            <TwitterIcon />
          </a>
        </div>

        {/* Description Paragraph */}
        <div className="rnxg-footer-description">
          <p>
            Robotics for Next Generation provides the best platform to work on different 
            problem statements and to create the best solutions for them.
          </p>
        </div>

        {/* Divider Line */}
        <hr className="rnxg-footer-divider" />

        {/* Bottom copyright details */}
        <div className="rnxg-footer-bottom">
          <p className="footer-copyright">Copyright © 2025 RNXG. All Rights Reserved.</p>
          <a href="mailto:rnxg@sggs.ac.in" className="footer-email">rnxg@sggs.ac.in</a>
          <p className="footer-credits">Designed & Developed by Team RNXG</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
