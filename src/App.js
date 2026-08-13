import React from "react";
import "./App.css";      // hero background
import companyLogo from "./assets/asvaa logo.jpg"; 
import automationVideo from "./assets/automation video.mp4";
 // company logo

function App() {
  return (
    <div className="App">
      {/* Header with centered logo */}
<header className="header">
  <div className="header-center">
    <img src={companyLogo} alt="ASVAA Global Logo" className="company-logo" />
    <h1 className="company-heading">ASVAA Global Technologies Pvt Ltd</h1>
    <p className="company-slogan">Speed Meets Wisdom</p>
  </div>

  <nav className="header-right">
    <ul className="nav-links">
      <li><a href="#about">About Us</a></li>
      <li><a href="#industries">Industries</a></li>
      <li><a href="#solutions">Solutions</a></li>
      <li><a href="#careers">Careers</a></li>
    </ul>
  </nav>
</header>


    <section className="hero">
  <video
    className="hero-video"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src={automationVideo} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  <div className="hero-overlay">
    <h1>AI  •  Robotics  •  Smart Manufacturing  •  Electric Mobility  •  Advanced Engineering
</h1>
    <p>
      ASVAA Global Technologies delivers end-to-end engineering,
      automation, manufacturing and global solutions that empower
      businesses to lead in a changing world.
    </p>
   
  </div>
</section>



      {/* What We Do */}
      <section id="capabilities" className="capabilities">
        <h2>What We Do</h2>
        <div className="capability-grid">
          <div className="cap-card">Engineering & Automation</div>
          <div className="cap-card">Manufacturing Excellence</div>
          <div className="cap-card">Global Trading</div>
          <div className="cap-card">Import & Export</div>
          <div className="cap-card">Consulting Solutions</div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="industries">
        <h2>Industries We Serve</h2>
        <div className="industry-grid">
          <div className="industry-card">Automotive</div>
          <div className="industry-card">Industrial Manufacturing</div>
          <div className="industry-card">Automation</div>
          <div className="industry-card">Energy</div>
          <div className="industry-card">Infrastructure</div>
          <div className="industry-card">Technology</div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>About ASVAA</h2>
        <p>Engineering a better tomorrow, together.</p>
        <div className="stats-grid">
          <div className="stat"><strong>150+</strong><br/>Engineering Experts</div>
          <div className="stat"><strong>25+</strong><br/>Countries Served</div>
          <div className="stat"><strong>500+</strong><br/>Successful Projects</div>
          <div className="stat"><strong>98%</strong><br/>Client Satisfaction</div>
        </div>
      </section>

      {/* Global Presence */}
      <section id="presence" className="presence">
        <h2>Global Presence</h2>
        <p>Our offices span across India, UAE, Germany, Singapore, and USA.</p>
        <div className="map-placeholder">[World Map Image Here]</div>
      </section>

      {/* Footer Banner */}
      <section className="footer-banner">
        <h2>Have a challenge? Let’s engineer the solution.</h2>
        <button className="btn-primary">Get In Touch</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 ASVAA Global Technologies. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
