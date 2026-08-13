import './App.css';
import { useState } from 'react';

function App() {
  const [selectedVertical, setSelectedVertical] = useState(null);

  const closeModal = () => setSelectedVertical(null);

  const getBackgroundImage = () => {
    switch (selectedVertical) {
      case "industrialAI": return "/assets/industrial_AI.jpg";
      case "smartFactory": return "/assets/smart_factory.jpg";
      case "electricMobility": return "/assets/electric_mobility.jpg";
      case "engineering": return "/assets/engineering.jpg";
      case "transportation": return "/assets/transportation.jpg";
      case "technology": return "/assets/technology.jpg";
      default: return "";
    }
  };

  return (
    <div className="App">
      {/* Navbar */}
 <header className="navbar">
  <div className="logo">ASVAA Global Technologies</div>
  <div className="nav-container">
    <ul className="nav-links left-links">
      <li><a href="#about">About Us</a></li>
      <li><a href="#verticals">Business Verticals</a></li>
      <li><a href="#case-studies">Case Studies</a></li>
    </ul>
    <ul className="nav-links right-links">
      <li><a href="#contact">Contact</a></li>
    </ul>
  </div>
</header>


      {/* Hero with video background */}
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/assets/hero-bg.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay">
          <h1>Engineering Intelligent Industry</h1>
          <p>
            We use aerospace-grade precision and innovation in AI, robotics,
            electric mobility, and advanced manufacturing to help our customers
            build smarter, sustainable, and autonomous operations.
          </p>
          <a href="#verticals" className="btn-primary">Discover More &gt;</a>
        </div>
      </section>

      {/* Business Verticals */}
      <section
        id="verticals"
        className="verticals"
        style={{
          backgroundImage: "url(/assets/Our_Business_Verticals.jpg)",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <h2>Our Business Verticals</h2>

        {!selectedVertical ? (
          <div className="vertical-grid">
            <div className="vertical-card" onClick={() => setSelectedVertical("industrialAI")}>
              Industrial AI & Robotics
            </div>
            <div className="vertical-card" onClick={() => setSelectedVertical("smartFactory")}>
              Smart Factory & Industry 4.0
            </div>
            <div className="vertical-card" onClick={() => setSelectedVertical("electricMobility")}>
              Electric Mobility & Energy
            </div>
            <div className="vertical-card" onClick={() => setSelectedVertical("engineering")}>
              Engineering & Manufacturing
            </div>
            <div className="vertical-card" onClick={() => setSelectedVertical("transportation")}>
              Transportation & Logistics
            </div>
            <div className="vertical-card" onClick={() => setSelectedVertical("technology")}>
              Technology Products & Services
            </div>
          </div>
        ) : (
          <div
            className="modal-content"
            style={{
              backgroundImage: `url(${getBackgroundImage()})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-text">
              {/* Vertical content blocks unchanged */}
              {selectedVertical === "industrialAI" && (
                <>
                  <h2>VERTICAL 01: Industrial AI, Robotics & Intelligent Automation</h2>
                  <p>Machine intelligence that sees, decides and acts on the factory floor.</p>
                  <ul>
                    <li><strong>Industrial AI & Machine Intelligence:</strong> Predictive quality, process optimisation and autonomous decisioning</li>
                    <li><strong>Machine Vision & Intelligent Control:</strong> Inline inspection, defect detection and adaptive control systems</li>
                    <li><strong>Robotics & Intelligent Robotic Systems:</strong> Robotic cells for assembly, welding, handling and inspection</li>
                    <li><strong>AGVs, AMRs & Integrated Automation:</strong> Driverless transport and fleet orchestration across the plant</li>
                  </ul>
                </>
              )}
              {selectedVertical === "smartFactory" && (
                <>
                  <h2>VERTICAL 02: Smart Factory, Industry 4.0 & Digital Manufacturing</h2>
                  <p>Connected plants and automated operations where data drives every decision in real time.</p>
                  <ul>
                    <li><strong>Smart Factory & Industry 4.0:</strong> Connected lines, real-time OEE and closed-loop production control</li>
                    <li><strong>Industrial IoT & Digital Twin:</strong> Sensor networks, edge gateways, virtual commissioning and simulation</li>
                    <li><strong>Process & Factory Automation:</strong> PLC, SCADA and line automation for continuous and discrete plants</li>
                    <li><strong>Warehouse & Material Handling Automation:</strong> Automated storage, retrieval, palletising and AGV-based movement</li>
                  </ul>
                </>
              )}
              {selectedVertical === "electricMobility" && (
                <>
                  <h2>VERTICAL 03: Electric Mobility & Energy Technologies</h2>
                  <p>Powering clean, sustainable movement — from cell to charge point.</p>
                  <ul>
                    <li><strong>Electric Vehicle Technologies:</strong> EV powertrain, drives, controllers and vehicle systems engineering</li>
                    <li><strong>Battery Packs, BMS & ESS:</strong> Advanced cells, pack design, management electronics and storage</li>
                    <li><strong>Charging Infrastructure:</strong> AC/DC charging systems, networks and smart-charge management</li>
                    <li><strong>Clean Energy & Sustainable Mobility:</strong> Renewable integration and low-carbon mobility solutions</li>
                  </ul>
                </>
              )}
              {selectedVertical === "engineering" && (
                <>
                  <h2>VERTICAL 04: Engineering, Heavy Machinery & Advanced Manufacturing</h2>
                  <p>Technology-driven manufacture of the machines that build industry.</p>
                  <ul>
                    <li><strong>Heavy Machinery & Industrial Equipment:</strong> Design and manufacture of automation systems and engineering products</li>
                    <li><strong>Precision Engineering Products:</strong> High-tolerance components and high-performance manufacturing solutions</li>
                    <li><strong>Mechatronic Systems:</strong> Integrated mechanical, electrical and control engineering</li>
                    <li><strong>Install, Integrate & Maintain:</strong> Full lifecycle support for technology-enabled equipment</li>
                  </ul>
                </>
              )}
              {selectedVertical === "transportation" && (
                <>
                  <h2>VERTICAL 05: Transportation, Smart Logistics & Supply Chain Technologies</h2>
                  <p>Intelligent movement of goods — inside the plant and across the network.</p>
                  <ul>
                    <li><strong>Intelligent Transportation Systems:</strong> Smart mobility platforms and connected transport infrastructure</li>
                    <li><strong>Smart Logistics & Supply Chain:</strong> Optimisation, visibility and fleet management systems</li>
                    <li><strong>Logistics Automation:</strong> Automated sortation, dispatch and yard operations</li>
                    <li><strong>Intelligent Intralogistics:</strong> AGV-based material movement and warehouse automation</li>
                  </ul>
                </>
              )}
              {selectedVertical === "technology" && (
                <>
                  <h2>VERTICAL 06: Technology Products, Engineering Services & Industrial Innovation</h2>
                  <p>From first concept to commercialised product — engineered, manufactured and supported in-house.</p>
                  <ul>
                    <li><strong>Product Engineering:</strong> Research, design, development, engineering, manufacture and commercialisation of technology-driven products</li>
                    <li><strong>Industrial Digital Solutions:</strong> Engineering design services, product development and end-to-end system integration</li>
                    <li><strong>Research & Development:</strong> Innovative industrial technologies, advanced engineering solutions and next-generation manufacturing systems</li>
                  </ul>
                </>
              )}
            </div>
          </div>
        )}
      </section>
      {/* Case Studies */}
<section id="case-studies" className="case-studies">
  <h2>TRACK RECORD – PROVEN ENGINEERING. REAL INDUSTRIAL APPLICATIONS.</h2>
  <p>
    Selected projects from our automation engineering journey.
  </p>

  <div className="case-grid">
    <div className="case-card">
 <h3>
  <button 
    className="link-button"
    onClick={() => setSelectedVertical("vishay")}
  >
    Vishay Precision Group
  </button>
</h3>

  <p><strong>Application:</strong> Robotic sealant application</p>
  <p><strong>Technology:</strong> Motoman GP-08 + Omron Vision</p>
</div>

    <div className="case-card">
      <h3>Isuzu Motors India</h3>
      <p><strong>Application:</strong> Automotive sealant application</p>
      <p><strong>Technology:</strong> Mitsubishi SCARA robot</p>
    </div>

    <div className="case-card">
      <h3>Bray Controls India</h3>
      <p><strong>Application:</strong> CNC / VMC machine tending</p>
      <p><strong>Technology:</strong> Motoman GP-25</p>
    </div>

    <div className="case-card">
      <h3>Roca Bathroom Products</h3>
      <p><strong>Application:</strong> Injection moulding pick & place</p>
      <p><strong>Technology:</strong> Motoman GP25-12</p>
    </div>

    <div className="case-card">
      <h3>Carborundum Universal</h3>
      <p><strong>Application:</strong> Robot grinding & testing</p>
      <p><strong>Technology:</strong> Fanuc robot + force sensor</p>
    </div>

    <div className="case-card">
      <h3>Switch Mobility</h3>
      <p><strong>Application:</strong> 360° bus transfer automation</p>
      <p><strong>Technology:</strong> Battery-operated, DC servo drive</p>
    </div>
  </div>

{selectedVertical === "vishay" && (
  <div
    className="modal-content"
    style={{
      backgroundImage: "url(/assets/Vishay_Precision_Group.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}
  >
    {/* Close button */}
    <button className="modal-close" onClick={closeModal}>×</button>

    <div className="modal-text">
      <h2>Case Study: Vishay Precision Group</h2>
      <p>Robotic sealant application using Motoman GP-08 + Omron Vision.</p>
      <ul>
        <li><strong>Application:</strong> Robotic sealant application</li>
        <li><strong>Technology:</strong> Motoman GP-08 + Omron Vision</li>
        <li><strong>Outcome:</strong> Precision automation with integrated vision control</li>
      </ul>
    </div>
  </div>
)}



  <p className="case-footer">
    From robotics and machine automation to vision, manufacturing automation and industrial mobility — proven through real industrial applications.
  </p>
</section>


      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>📞 +91 96001 99619</p>
        <p>✉️ anand@asvaaglobal.com</p>
        <p>🌐 www.asvaaglobal.com</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 ASVAA Global Technologies Pvt Ltd. All Rights Reserved.</p>
      </footer>
    </div>
  );
  
}

export default App;
