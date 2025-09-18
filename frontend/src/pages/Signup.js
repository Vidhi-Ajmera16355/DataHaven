import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.js";
import { useAuth } from "../context/AuthContext.js";
import {
  Code,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Sun,
  Moon,
  Shield,
  CheckCircle,
} from "lucide-react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import "../styles/Signup.css";

const SignupPage = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      alert("Please enter your name.");
      return false;
    }
    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return false;
    }
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return false;
    }
    if (!acceptTerms) {
      alert("Please accept the Terms of Service and Privacy Policy.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const token = "demo-token-" + Date.now();
      const userInfo = {
        email: formData.email,
        name: formData.name,
      };

      login(token, userInfo);
      navigate("/");
    } catch (error) {
      console.error("Signup failed:", error);
      alert("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      // Simulate Google signup
      const userInfo = {
        email: "demo@google.com",
        name: "Demo User",
      };
      const token = "google-token-" + Date.now();
      login(token, userInfo);
      navigate("/");
    } catch (error) {
      console.error("Google signup failed:", error);
      alert("Google signup failed. Please try again.");
    }
  };

  return (
    <div className={`auth-page ${isDarkMode ? "dark" : "light"}`}>
      <div className="auth-container">
        <div className="auth-visual">
          <DotLottieReact
            src="https://lottie.host/dc62d82a-bfe7-40da-9a24-f288d2091843/ARq8kqUeNP.lottie"
            loop
            autoplay
          />
          <div className="visual-content">
            <h2>Join Us Today!</h2>
            <p>Create your account and start your journey with us</p>
            <div className="floating-elements">
              <div className="floating-card card-1">
                <User size={32} />
              </div>
              <div className="floating-card card-2">
                <Shield size={24} />
              </div>
              <div className="floating-card card-3">
                <CheckCircle size={28} />
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <Code size={32} />
              <span>DataHaven.ai</span>
            </Link>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="auth-form">
            <h1>Create Account</h1>
            <p className="auth-subtitle">
              Join thousands of users already using our platform.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" size={20} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" size={20} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <Lock className="input-icon" size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    minLength="6"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <small className="password-hint">
                  Password must be at least 6 characters
                </small>
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <div className="input-wrapper">
                  <Lock className="input-icon" size={20} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              <label className="checkbox-wrapper">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  required
                />
                <span className="checkmark"></span>I agree to the{" "}
                <a href="#" target="_blank">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" target="_blank">
                  Privacy Policy
                </a>
              </label>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading || !acceptTerms}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="divider">
              <span>or</span>
            </div>

            <button className="btn btn-google" onClick={handleGoogleSignup}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path
                  fill="#4285f4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34a853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#fbbc05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#ea4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
