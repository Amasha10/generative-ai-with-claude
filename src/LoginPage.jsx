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

export default function LoginPage({ onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async () => {
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsLoading(false);
    setSuccess(true);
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
      maxWidth: "420px",
      margin: "20px",
      background: "rgba(15,14,23,0.85)",
      border: "1px solid rgba(200,170,100,0.2)",
      borderRadius: "4px",
      padding: "52px 44px",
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
      marginBottom: "40px",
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
      marginBottom: "20px",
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
    input: (isFocused) => ({
      width: "100%",
      padding: "14px 16px",
      background: isFocused ? "rgba(200,170,100,0.06)" : "rgba(255,255,255,0.02)",
      border: `1px solid ${isFocused ? "rgba(200,170,100,0.5)" : "rgba(200,170,100,0.12)"}`,
      borderRadius: "2px",
      color: "#e8dcc8",
      fontSize: "15px",
      fontFamily: "'Georgia', serif",
      outline: "none",
      transition: "all 0.3s ease",
      boxSizing: "border-box",
      boxShadow: isFocused ? "0 0 0 3px rgba(200,170,100,0.06), inset 0 1px 3px rgba(0,0,0,0.2)" : "inset 0 1px 3px rgba(0,0,0,0.2)",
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
    forgotLink: {
      display: "block",
      textAlign: "right",
      fontSize: "11px",
      letterSpacing: "0.1em",
      color: "rgba(200,170,100,0.4)",
      textDecoration: "none",
      marginBottom: "28px",
      marginTop: "8px",
      cursor: "pointer",
      transition: "color 0.2s",
    },
    error: {
      background: "rgba(220,80,80,0.08)",
      border: "1px solid rgba(220,80,80,0.2)",
      borderRadius: "2px",
      padding: "10px 14px",
      marginBottom: "20px",
      fontSize: "12px",
      color: "rgba(220,130,130,0.9)",
      letterSpacing: "0.03em",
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
      marginTop: "28px",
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

      {/* Background Orbs */}
      <FloatingOrb style={{ width: 500, height: 500, top: "-10%", right: "-15%", background: "rgba(200,170,100,0.06)", animation: "pulse-orb 8s ease-in-out infinite" }} />
      <FloatingOrb style={{ width: 400, height: 400, bottom: "-15%", left: "-10%", background: "rgba(120,100,200,0.05)", animation: "pulse-orb 10s ease-in-out infinite 2s" }} />
      <FloatingOrb style={{ width: 300, height: 300, top: "40%", left: "30%", background: "rgba(200,170,100,0.03)", animation: "pulse-orb 12s ease-in-out infinite 4s" }} />

      <div style={styles.noise} />
      <div style={styles.grid} />

      <div style={styles.card}>
        {/* Corner Accents */}
        <div style={{ ...styles.cornerAccent, top: 0, left: 0, borderWidth: "1px 0 0 1px" }} />
        <div style={{ ...styles.cornerAccent, top: 0, right: 0, borderWidth: "1px 1px 0 0" }} />
        <div style={{ ...styles.cornerAccent, bottom: 0, left: 0, borderWidth: "0 0 1px 1px" }} />
        <div style={{ ...styles.cornerAccent, bottom: 0, right: 0, borderWidth: "0 1px 1px 0" }} />

        {/* Logo */}
        <div style={styles.logo}>
          <div style={styles.logoMark}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(200,170,100,0.8)" strokeWidth="1.2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h1 style={styles.logoText}>Nexus</h1>
          <p style={styles.tagline}>Member Portal</p>
        </div>

        {/* Divider */}
        <div style={styles.divider}>
          <div style={styles.dividerLine} />
          <span style={styles.dividerText}>Sign In</span>
          <div style={styles.dividerLine} />
        </div>

        {/* Success State */}
        {success ? (
          <div style={styles.success}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(80,200,100,0.8)" strokeWidth="1.5" style={{ margin: "0 auto 12px", display: "block" }}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <p style={styles.successText}>Access Granted</p>
            <p style={{ fontSize: "12px", color: "rgba(200,170,100,0.4)", marginTop: "8px", letterSpacing: "0.05em" }}>Welcome back</p>
          </div>
        ) : (
          <>
            {/* Error */}
            {error && <div style={styles.error}>{error}</div>}

            {/* Email Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  style={styles.input(focusedField === "email")}
                />
              </div>
            </div>

            {/* Password Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••••"
                  style={{ ...styles.input(focusedField === "password"), paddingRight: "44px" }}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <span style={styles.forgotLink}>Forgot your password?</span>

            {/* Submit Button */}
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
                  Authenticating
                </>
              ) : (
                <>
                  Enter Portal
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>

            {/* Footer */}
            <div style={styles.footer}>
              <span style={styles.footerText}>
                No account?{" "}
                <span style={styles.footerLink} onClick={onSwitchToSignup}>Create Account</span>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
