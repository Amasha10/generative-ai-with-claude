import { useState, useEffect } from "react";

const FloatingOrb = ({ style }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: "50%",
      filter: "blur(80px)",
      pointerEvents: "none",
      ...style,
    }}
  />
);

export default function SignupPage({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!formData.password) {
      setPasswordStrength(0);
      return;
    }
    let strength = 0;
    if (formData.password.length >= 8) strength += 25;
    if (formData.password.length >= 12) strength += 15;
    if (/[a-z]/.test(formData.password) && /[A-Z]/.test(formData.password)) strength += 20;
    if (/\d/.test(formData.password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(formData.password)) strength += 20;
    setPasswordStrength(Math.min(strength, 100));
  }, [formData.password]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Password must include uppercase, lowercase, and number";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsLoading(false);
    setSuccess(true);
  };

  const getStrengthColor = () => {
    if (passwordStrength < 40) return "rgba(220,80,80,0.7)";
    if (passwordStrength < 70) return "rgba(230,160,50,0.7)";
    return "rgba(80,200,100,0.7)";
  };

  const getStrengthLabel = () => {
    if (passwordStrength === 0) return "";
    if (passwordStrength < 40) return "Weak";
    if (passwordStrength < 70) return "Fair";
    return "Strong";
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#0a0a0f",
      fontFamily: "'Georgia', serif",
      position: "relative",
      overflow: "hidden",
      padding: "40px 20px",
    },
    noise: {
      position: "fixed",
      inset: 0,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
      pointerEvents: "none",
      zIndex: 1,
    },
    grid: {
      position: "fixed",
      inset: 0,
      backgroundImage: `linear-gradient(rgba(200,170,100,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,170,100,0.04) 1px, transparent 1px)`,
      backgroundSize: "60px 60px",
      pointerEvents: "none",
      zIndex: 1,
    },
    card: {
      position: "relative",
      zIndex: 10,
      width: "100%",
      maxWidth: "480px",
      background: "rgba(15,14,23,0.85)",
      border: "1px solid rgba(200,170,100,0.2)",
      borderRadius: "4px",
      padding: "48px 40px",
      backdropFilter: "blur(20px)",
      boxShadow: "0 0 0 1px rgba(200,170,100,0.05), 0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(200,170,100,0.1)",
      opacity: mounted ? 1 : 0,
      transform: mounted ? "translateY(0)" : "translateY(24px)",
      transition: "opacity 0.8s ease, transform 0.8s ease",
    },
    cornerAccent: {
      position: "absolute",
      width: "20px",
      height: "20px",
      borderColor: "rgba(200,170,100,0.5)",
      borderStyle: "solid",
    },
    logo: {
      textAlign: "center",
      marginBottom: "36px",
    },
    logoMark: {
      width: "48px",
      height: "48px",
      margin: "0 auto 16px",
      border: "1px solid rgba(200,170,100,0.4)",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    logoText: {
      fontSize: "22px",
      letterSpacing: "0.25em",
      color: "#c8aa64",
      fontWeight: "400",
      textTransform: "uppercase",
      margin: "0 0 4px",
    },
    tagline: {
      fontSize: "11px",
      letterSpacing: "0.15em",
      color: "rgba(200,170,100,0.4)",
      textTransform: "uppercase",
      fontFamily: "'Georgia', serif",
    },
    divider: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "32px",
    },
    dividerLine: {
      flex: 1,
      height: "1px",
      background: "linear-gradient(90deg, transparent, rgba(200,170,100,0.2), transparent)",
    },
    dividerText: {
      fontSize: "10px",
      letterSpacing: "0.2em",
      color: "rgba(200,170,100,0.3)",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    },
    fieldGroup: {
      marginBottom: "18px",
      position: "relative",
    },
    label: {
      display: "block",
      fontSize: "10px",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: "rgba(200,170,100,0.5)",
      marginBottom: "8px",
      fontFamily: "'Georgia', serif",
    },
    inputWrapper: {
      position: "relative",
    },
    input: (isFocused, hasError) => ({
      width: "100%",
      padding: "14px 16px",
      background: isFocused ? "rgba(200,170,100,0.06)" : "rgba(255,255,255,0.02)",
      border: `1px solid ${hasError ? "rgba(220,80,80,0.5)" : isFocused ? "rgba(200,170,100,0.5)" : "rgba(200,170,100,0.12)"}`,
      borderRadius: "2px",
      color: "#e8dcc8",
      fontSize: "15px",
      fontFamily: "'Georgia', serif",
      outline: "none",
      transition: "all 0.3s ease",
      boxSizing: "border-box",
      boxShadow: hasError 
        ? "0 0 0 3px rgba(220,80,80,0.06), inset 0 1px 3px rgba(0,0,0,0.2)"
        : isFocused 
          ? "0 0 0 3px rgba(200,170,100,0.06), inset 0 1px 3px rgba(0,0,0,0.2)" 
          : "inset 0 1px 3px rgba(0,0,0,0.2)",
    }),
    eyeBtn: {
      position: "absolute",
      right: "14px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "rgba(200,170,100,0.4)",
      padding: "4px",
      display: "flex",
      alignItems: "center",
      transition: "color 0.2s",
    },
    error: {
      fontSize: "10px",
      color: "rgba(220,130,130,0.9)",
      marginTop: "6px",
      letterSpacing: "0.05em",
    },
    strengthBar: {
      height: "3px",
      background: "rgba(200,170,100,0.1)",
      borderRadius: "2px",
      marginTop: "8px",
      overflow: "hidden",
    },
    strengthFill: {
      height: "100%",
      width: `${passwordStrength}%`,
      background: getStrengthColor(),
      transition: "all 0.3s ease",
    },
    strengthLabel: {
      fontSize: "9px",
      color: getStrengthColor(),
      marginTop: "4px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
    },
    terms: {
      fontSize: "11px",
      color: "rgba(200,170,100,0.3)",
      lineHeight: "1.6",
      marginTop: "20px",
      marginBottom: "24px",
      textAlign: "center",
      letterSpacing: "0.02em",
    },
    termsLink: {
      color: "rgba(200,170,100,0.6)",
      cursor: "pointer",
      textDecoration: "none",
      borderBottom: "1px solid rgba(200,170,100,0.2)",
      transition: "color 0.2s",
    },
    success: {
      background: "rgba(80,180,100,0.08)",
      border: "1px solid rgba(80,200,100,0.2)",
      borderRadius: "2px",
      padding: "24px 20px",
      textAlign: "center",
    },
    successText: {
      fontSize: "13px",
      letterSpacing: "0.1em",
      color: "rgba(120,220,140,0.9)",
      textTransform: "uppercase",
    },
    submitBtn: {
      width: "100%",
      padding: "15px",
      background: isLoading
        ? "rgba(200,170,100,0.15)"
        : "linear-gradient(135deg, rgba(200,170,100,0.25) 0%, rgba(180,145,80,0.35) 100%)",
      border: "1px solid rgba(200,170,100,0.4)",
      borderRadius: "2px",
      color: "#c8aa64",
      fontSize: "11px",
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      cursor: isLoading ? "not-allowed" : "pointer",
      fontFamily: "'Georgia', serif",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      boxShadow: "0 2px 20px rgba(200,170,100,0.1)",
    },
    footer: {
      textAlign: "center",
      marginTop: "24px",
    },
    footerText: {
      fontSize: "12px",
      color: "rgba(200,170,100,0.3)",
      letterSpacing: "0.05em",
    },
    footerLink: {
      color: "rgba(200,170,100,0.7)",
      cursor: "pointer",
      textDecoration: "none",
      borderBottom: "1px solid rgba(200,170,100,0.3)",
      transition: "color 0.2s",
    },
  };

  const EyeIcon = ({ open }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      {open ? (
        <>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      )}
    </svg>
  );

  const Spinner = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      style={{ animation: "spin 1s linear infinite" }}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse-orb { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.1); } }
        input:-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15,14,23,0.95) inset !important; -webkit-text-fill-color: #e8dcc8 !important; }
        input::placeholder { color: rgba(200,170,100,0.2) !important; font-family: Georgia, serif; }
      `}</style>

      <FloatingOrb style={{ width: 500, height: 500, top: "-10%", right: "-15%", background: "rgba(200,170,100,0.06)", animation: "pulse-orb 8s ease-in-out infinite" }} />
      <FloatingOrb style={{ width: 400, height: 400, bottom: "-15%", left: "-10%", background: "rgba(120,100,200,0.05)", animation: "pulse-orb 10s ease-in-out infinite 2s" }} />
      <FloatingOrb style={{ width: 300, height: 300, top: "40%", left: "30%", background: "rgba(200,170,100,0.03)", animation: "pulse-orb 12s ease-in-out infinite 4s" }} />

      <div style={styles.noise} />
      <div style={styles.grid} />

      <div style={styles.card}>

        <div style={{ ...styles.cornerAccent, top: 0, left: 0, borderWidth: "1px 0 0 1px" }} />
        <div style={{ ...styles.cornerAccent, top: 0, right: 0, borderWidth: "1px 1px 0 0" }} />
        <div style={{ ...styles.cornerAccent, bottom: 0, left: 0, borderWidth: "0 0 1px 1px" }} />
        <div style={{ ...styles.cornerAccent, bottom: 0, right: 0, borderWidth: "0 1px 1px 0" }} />

        <div style={styles.logo}>
          <div style={styles.logoMark}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(200,170,100,0.8)" strokeWidth="1.2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h1 style={styles.logoText}>Nexus</h1>
          <p style={styles.tagline}>Member Portal</p>
        </div>

        <div style={styles.divider}>
          <div style={styles.dividerLine} />
          <span style={styles.dividerText}>Create Account</span>
          <div style={styles.dividerLine} />
        </div>

        {success ? (
          <div style={styles.success}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(80,200,100,0.8)" strokeWidth="1.5" style={{ margin: "0 auto 12px", display: "block" }}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <p style={styles.successText}>Account Created</p>
            <p style={{ fontSize: "12px", color: "rgba(200,170,100,0.4)", marginTop: "8px", letterSpacing: "0.05em" }}>Welcome to Nexus</p>
          </div>
        ) : (
          <>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputWrapper}>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  onFocus={() => setFocusedField("fullName")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="John Doe"
                  style={styles.input(focusedField === "fullName", errors.fullName)}
                />
              </div>
              {errors.fullName && <div style={styles.error}>{errors.fullName}</div>}
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  style={styles.input(focusedField === "email", errors.email)}
                />
              </div>
              {errors.email && <div style={styles.error}>{errors.email}</div>}
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••••"
                  style={{ ...styles.input(focusedField === "password", errors.password), paddingRight: "44px" }}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
              {formData.password && (
                <>
                  <div style={styles.strengthBar}>
                    <div style={styles.strengthFill} />
                  </div>
                  {getStrengthLabel() && (
                    <div style={styles.strengthLabel}>{getStrengthLabel()}</div>
                  )}
                </>
              )}
              {errors.password && <div style={styles.error}>{errors.password}</div>}
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Confirm Password</label>
              <div style={styles.inputWrapper}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  onFocus={() => setFocusedField("confirmPassword")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••••"
                  style={{ ...styles.input(focusedField === "confirmPassword", errors.confirmPassword), paddingRight: "44px" }}
                />
                <button
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeBtn}
                >
                  <EyeIcon open={showConfirmPassword} />
                </button>
              </div>
              {errors.confirmPassword && <div style={styles.error}>{errors.confirmPassword}</div>}
            </div>

            <div style={styles.terms}>
              By creating an account, you agree to our{" "}
              <span style={styles.termsLink}>Terms of Service</span>
              {" "}and{" "}
              <span style={styles.termsLink}>Privacy Policy</span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              style={styles.submitBtn}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(200,170,100,0.35) 0%, rgba(180,145,80,0.5) 100%)";
                  e.currentTarget.style.boxShadow = "0 4px 30px rgba(200,170,100,0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(200,170,100,0.25) 0%, rgba(180,145,80,0.35) 100%)";
                  e.currentTarget.style.boxShadow = "0 2px 20px rgba(200,170,100,0.1)";
                }
              }}
            >
              {isLoading ? (
                <>
                  <Spinner />
                  Creating Account
                </>
              ) : (
                <>
                  Create Account
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>

            <div style={styles.footer}>
              <span style={styles.footerText}>
                Already have an account?{" "}
                <span style={styles.footerLink} onClick={onSwitchToLogin}>Sign In</span>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
