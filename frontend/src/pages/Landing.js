import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import Navigation from "../components/Navigation";
import {
  Code,
  Shield,
  CheckCircle,
  ArrowRight,
  Users,
  Clock,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

const LandingPage = () => {
  const { isDarkMode } = useTheme();
  const { isAuthenticated } = useAuth();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const navigate = useNavigate();

  const handleFeatureClick = (path) => {
    if (isAuthenticated) {
      navigate(path);
    } else {
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Handle contact form submission
    alert("Thank you for your message! We'll get back to you soon.");
    setContactForm({
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
    });
  };

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={`landing ${isDarkMode ? "dark" : "light"}`}>
      <Navigation />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Next-Gen <span className="gradient-text">AI Solution</span>
            </h1>
            <p className="hero-subtitle">
              Revolutionize your workflow with AI-powered tools designed for
              modern developers and teams. Experience the future of productivity
              today.
            </p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary btn-large"
                onClick={() => handleFeatureClick("/platform1")}
              >
                Get Started Free
              </button>
              <button className="btn btn-outline btn-large">Watch Demo</button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card">
              <div className="card-content">
                <div className="pulse-dot"></div>
                <span>AI Powered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="platforms">
        <div className="container">
          <h2 className="section-title">Choose Your Platform</h2>
          <div className="platform-grid">
            <div
              className="platform-card"
              onClick={() => handleFeatureClick("/platform1")}
            >
              <div className="platform-icon">
                <Code size={32} />
              </div>
              <h3>Ask AI</h3>
              <p>
                Query your PDFs and code using simple prompts and get precise
                answers.
              </p>
              <ArrowRight className="platform-arrow" size={20} />
            </div>
            <div
              className="platform-card"
              onClick={() => handleFeatureClick("/platform2")}
            >
              <div className="platform-icon">
                <Shield size={32} />
              </div>
              <h3>User Dashboard</h3>
              <p>
                Manage files, view history, and review AI-suggested excerpts.
              </p>
              <ArrowRight className="platform-arrow" size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="features-content">
            <div className="features-text">
              <h2 className="section-title">Why Choose Our Solution?</h2>
              <p className="features-description">
                Elevate your development experience with cutting-edge AI-powered
                tools that understand your workflow.
              </p>

              <div className="features-list">
                <div className="feature-item">
                  <CheckCircle className="feature-icon" size={20} />
                  <div>
                    <h4>Instant AI Feedback</h4>
                    <p>Get real-time insights and suggestions as you work</p>
                  </div>
                </div>
                <div className="feature-item">
                  <CheckCircle className="feature-icon" size={20} />
                  <div>
                    <h4>Smart Analysis</h4>
                    <p>
                      Comprehensive code analysis with performance optimization
                    </p>
                  </div>
                </div>
                <div className="feature-item">
                  <CheckCircle className="feature-icon" size={20} />
                  <div>
                    <h4>Performance Validation</h4>
                    <p>
                      Automated testing with intelligent edge case detection
                    </p>
                  </div>
                </div>
                <div className="feature-item">
                  <CheckCircle className="feature-icon" size={20} />
                  <div>
                    <h4>Intelligent Suggestions</h4>
                    <p>AI-powered recommendations for code improvement</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="features-visual">
              <div className="feature-mockup">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="mockup-content">
                  <div className="code-line">
                    <span className="code-keyword">function</span>
                    <span className="code-function"> analyzeCode</span>
                    <span className="code-bracket">()</span>
                  </div>
                  <div className="ai-suggestion">
                    <div className="suggestion-icon">🤖</div>
                    <span>AI suggests performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Upload Your Code</h3>
              <p>Upload PDF or paste your code </p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>AI Analysis</h3>
              <p>
                Our advanced AI analyzes your code for patterns and potential
                improvements
              </p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Get Insights</h3>
              <p>
                Receive detailed feedback, suggestions, and optimization
                recommendations
              </p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Implement Changes</h3>
              <p>Apply the suggested improvements and see immediate results</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Us</h2>
              <p>
                We are a team of passionate developers and AI experts dedicated
                to creating tools that make complex development tasks simple.
                Our mission is to empower professionals with cutting-edge
                technology that enhances productivity and delivers exceptional
                results.
              </p>
              <p>
                With years of experience in the industry, we understand the
                challenges you face and have designed our solutions to address
                them directly.
              </p>
              <div className="stats">
                <div className="stat">
                  <Users className="stat-icon" size={24} />
                  <h4>10,000+</h4>
                  <p>Active Users</p>
                </div>
                <div className="stat">
                  <Clock className="stat-icon" size={24} />
                  <h4>99.9%</h4>
                  <p>Uptime</p>
                </div>
                <div className="stat">
                  <Shield className="stat-icon" size={24} />
                  <h4>24/7</h4>
                  <p>Support</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="team-placeholder">
                <Users size={64} />
                <p>Our Amazing Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Have questions or want to learn more? Reach out to our team.
          </p>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  value={contactForm.company}
                  onChange={handleContactChange}
                />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help?"
                  value={contactForm.subject}
                  onChange={handleContactChange}
                  required
                />
              </div>
            </div>
            <div className="form-group full-width">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Your message"
                rows="5"
                value={contactForm.message}
                onChange={handleContactChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-large">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <Code size={24} />
                <span>DataHaven.ai</span>
              </div>
              <p>Innovating today, shaping tomorrow</p>
              <div className="social-links">
                <a href="#" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="#" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" aria-label="YouTube">
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#pricing">Pricing</a>
            </div>

            <div className="footer-section">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#careers">Careers</a>
              <a href="#blog">Blog</a>
            </div>

            <div className="footer-section">
              <h4>Support</h4>
              <a href="#help">Help Center</a>
              <a href="#contact">Contact</a>
              <a href="#privacy">Privacy Policy</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 TechProduct.ai. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div
          className="modal-overlay"
          onClick={() => setShowLoginPrompt(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Authentication Required</h3>
            <p>Please log in to access this feature</p>
            <div className="modal-buttons">
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
              <button
                className="btn btn-outline"
                onClick={() => setShowLoginPrompt(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
