import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import logo from "./novacrest-logo.png"; // ensure this exists in src/

// 🌿 Collapsible Section Component
const Collapsible = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  return (
    <div className="collapsible">
      <button className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span className="arrow">{isOpen ? "▾" : "▸"}</span>
      </button>
      <div
        ref={contentRef}
        className="collapsible-content"
        style={{
          maxHeight: height,
          opacity: isOpen ? 1 : 0,
          transition: "max-height 0.5s ease, opacity 0.5s ease",
          overflow: "hidden",
        }}
      >
        <div className="collapsible-inner">{children}</div>
      </div>
    </div>
  );
};

// 🌾 Main App Component
export default function App() {
  const [showModal, setShowModal] = useState(false);
  const cardImage = `${process.env.PUBLIC_URL}/novacrest-visitingcard.png`;

  return (
    <div className="app">
      {/* 🌾 HERO SECTION */}
      <header className="hero">
        <div className="hero-content">
          <img src={logo} alt="NovaCrest Logo" className="hero-logo" />
          <h1>NovaCrest</h1>
          <p className="tagline">From Soil to Soul</p>
          <p className="subtitle">
            Button & Oyster Mushrooms • Cold-Pressed Mustard Oil • Organic Value-adds
          </p>
          <div className="hero-buttons">
            <button className="btn primary">🍄 Mushrooms</button>
            <button className="btn outline">🌻 Mustard Oil</button>
            <button className="btn tertiary">📊 Shareholding</button>
            <button className="btn card-btn" onClick={() => setShowModal(true)}>
              💳 View Visiting Card
            </button>
          </div>
        </div>
      </header>

      {/* 🌱 ABOUT SECTION */}
      <section className="about">
        <h2>About NovaCrest</h2>
        <p>
          NovaCrest एक integrated agri-processing startup है। हमारा focus है
          high-quality Button & Oyster mushrooms और traditional cold-pressed
          mustard oil — दोनों ही sustainable और hygiene-first production पर।
          हम smallholder farmers के साथ काम करके input support और fair
          procurement सुनिश्चित करते हैं।
        </p>
      </section>

      {/* 🍄 MUSHROOM SECTION */}
      <Collapsible title="Mushroom — Button & Oyster (Detailed)" defaultOpen={true}>
        <div className="grid large">
          <div className="card big">
            <h4>Button Mushroom</h4>
            <p>High-yield, consistent quality — ideal for mandi, hotels, and restaurants.</p>
            <ul>
              <li>Crop cycle: 18–22 days</li>
              <li>Packing: 200-g clamshells, 2–5 kg crates</li>
              <li>Distribution: daily harvest → same-day dispatch</li>
            </ul>
          </div>

          <div className="card big">
            <h4>Oyster Mushroom</h4>
            <p>Fast growing variety for premium chefs & retail packs.</p>
            <ul>
              <li>Crop cycle: 12–16 days</li>
              <li>Value-adds: dried flakes, mushroom powder</li>
              <li>Target: gourmet restaurants & packaged retail</li>
            </ul>
          </div>

          <div className="card big">
            <h4>Production Notes</h4>
            <p>
              Substrate: wheat/paddy straw compost; spawn from certified labs;
              hygiene + cold chain for fresh dispatch.
            </p>
          </div>
        </div>
      </Collapsible>

      {/* 🌻 MUSTARD */}
      <Collapsible title="Mustard (Sarso) Cold-Pressed Oil (Upcoming)">
        <div className="grid large">
          <div className="card big">
            <h4>Upcoming Unit</h4>
            <p>
              Our mustard oil line is currently in setup — using traditional
              kachi-ghani process with modern filtration.
            </p>
          </div>
          <div className="card big">
            <h4>Expected Launch</h4>
            <p>Target: Q2 2025 • Capacity: 500 L/day pilot unit.</p>
          </div>
        </div>
      </Collapsible>

      {/* 📦 QUALITY */}
      <Collapsible title="Quality, Certifications & Packaging">
        <ul className="large-list">
          <li>FSSAI registration: kitchen & processed SKUs plan</li>
          <li>HACCP basics for processing line, basic lab tests</li>
          <li>Private-label packaging + export-ready documentation</li>
        </ul>
      </Collapsible>

      {/* 📊 SHAREHOLDING */}
      <Collapsible title="Shareholding (Saved Details)">
        <div className="white-box big">
          <p>
            <strong>Authorized Capital:</strong> ₹45,00,000 <br />
            <strong>Total Shares:</strong> 4,50,000 (₹10 each)
          </p>
          <div className="grid large">
            <div className="owner-card big">
              <h3>N.K. Singh</h3>
              <p>Co-Founder</p>
              <p>50% • 2,25,000 shares (₹22,50,000)</p>
            </div>
            <div className="owner-card big">
              <h3>Raushan Singh Parmar</h3>
              <p>Co-Founder</p>
              <p>50% • 2,25,000 shares (₹22,50,000)</p>
            </div>
          </div>
        </div>
      </Collapsible>

      {/* 📅 ROADMAP */}
      <Collapsible title="6–12 Month Roadmap">
        <ul className="large-list">
          <li>Phase 1 — Setup: MCA, FSSAI, GST & trade license apply</li>
          <li>Phase 2 — Pilot: Mushroom trial + Mustard press (Upcoming)</li>
          <li>Phase 3 — Scale: Expand capacity, packaging & label design</li>
          <li>Phase 4 — Market Expansion: Retail, exports & subsidy apply</li>
        </ul>
      </Collapsible>

      {/* 👥 TEAM */}
      <Collapsible title="Team & Contact">
        <div className="team-grid">
          <div className="member"><div className="avatar">A</div><div><strong>Founder</strong><div>Strategy & Ops</div></div></div>
          <div className="member"><div className="avatar">P</div><div><strong>Production Lead</strong><div>Farm & Processing</div></div></div>
          <div className="member"><div className="avatar">S</div><div><strong>Sales Lead</strong><div>Retail & B2B</div></div></div>
        </div>
        <div className="contact-block">
          © NovaCrest — From Soil to Soul | Contact: Raushan Singh Parmar:- +91-9288229455,7992329456, N.K singh:- +91-7002465462• Gaya, Bihar
        </div>
      </Collapsible>

      {/* 💳 Visiting Card Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={cardImage} alt="NovaCrest Visiting Card" className="visiting-card" />
            <div className="modal-actions">
              <a href={cardImage} download="novacrest-visitingcard.png" className="btn download-btn">
                ⬇️ Download
              </a>
              <button className="btn close-btn" onClick={() => setShowModal(false)}>
                ✖ Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
