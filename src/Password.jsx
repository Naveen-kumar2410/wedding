import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import passImg from "./assets/passImg.jpeg";
import sorry from "./assets/sorry.jpeg";
import ninachapadi from "./assets/ninachapadi.mp4";

export default function Password() {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const [date, setDate] = useState("");
  const [unlocked, setUnlocked] = useState(
    sessionStorage.getItem("loveUnlocked") === "true"
  );
  const [error, setError] = useState(false);

  const CORRECT_DATE = "2022-02-02";

  const handleSubmit = () => {
    if (date === CORRECT_DATE) {
      setUnlocked(true);
      sessionStorage.setItem("loveUnlocked", "true");
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  /* 🎵 Play music only when unlocked */
  useEffect(() => {
    if (unlocked && audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
    }
  }, [unlocked]);

  /* 🔄 Clear unlock ONLY on refresh / tab close */
  useEffect(() => {
    const clearOnRefresh = () => {
      sessionStorage.removeItem("loveUnlocked");
    };
    window.addEventListener("beforeunload", clearOnRefresh);
    return () =>
      window.removeEventListener("beforeunload", clearOnRefresh);
  }, []);

  /* ===================== UNLOCKED VIEW ===================== */

  if (unlocked) {
    return (
      <div style={styles.page}>
        <style>{animations}</style>

        <audio ref={audioRef} src={ninachapadi} loop />

        <div style={styles.backArrow} onClick={() => navigate(-1)}>
          ←
        </div>

        <div style={styles.card}>
          <h1 style={styles.mainTitle}>
            Selvam <span style={styles.and}>&</span> Bhuvaneshwari
            <span style={styles.heart}>💜</span>
          </h1>

          <p style={styles.handwritten}>
            “Love didn’t arrive loudly —
            <br />
            it stayed quietly forever.”
          </p>

          <div style={styles.imageWrap}>
            <img src={passImg} alt="Love" style={styles.image} />
          </div>

          <p style={styles.message}>
            Some connections don’t need explanation.
            <br />
            They feel familiar —
            <br />
            like they’ve existed
            <br />
            long before time noticed.
            <br /><br />
            This is one of those loves.
          </p>

          <div style={styles.divider} />

          <p style={styles.footerText}>Forever feels natural with you</p>

          {/* Mobile image (flows below text) */}
          <div
            className="cornerNav mobileNav"
            onClick={() => navigate("/sorry")}
          >
            <img src={sorry} alt="Sorry" style={styles.cornerImage} />
          </div>

          {/* Desktop image (bottom-right) */}
          <div
            className="cornerNav desktopNav"
            onClick={() => navigate("/sorry")}
          >
            <img src={sorry} alt="Sorry" style={styles.cornerImage} />
          </div>
        </div>
      </div>
    );
  }

  /* ===================== LOCKED VIEW ===================== */

  return (
    <div style={styles.page}>
      <style>{animations}</style>

      <div style={styles.backArrow} onClick={() => navigate(-1)}>
        ←
      </div>

      <div style={styles.card}>
        <h2 style={styles.lockTitle}>Our First Moment</h2>
        <p style={styles.subText}>
          The day everything quietly changed.
        </p>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            ...styles.input,
            borderColor: error ? "#ffb6c1" : "transparent",
          }}
        />

        {error && <p style={styles.error}>Not that day.</p>}

        <button style={styles.button} onClick={handleSubmit}>
          Enter
        </button>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #2b0a3d, #120015)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    padding: "24px",
    fontFamily: "'Poppins', sans-serif",
  },

  backArrow: {
    position: "absolute",
    top: "22px",
    left: "22px",
    fontSize: "32px",
    color: "rgba(255,255,255,0.85)",
    cursor: "pointer",
    zIndex: 10,
  },

  card: {
    background: "rgba(255,255,255,0.10)",
    backdropFilter: "blur(30px)",
    borderRadius: "30px",
    padding: "50px",
    maxWidth: "460px",
    width: "100%",
    textAlign: "center",
    color: "#fff",
    boxShadow: "0 50px 140px rgba(0,0,0,0.6)",
    position: "relative",
    animation: "fadeUp 1.2s ease",
  },

  mainTitle: { fontSize: "34px", fontWeight: "500" },
  and: { color: "#f7c6d0", padding: "0 6px" },
  heart: { marginLeft: "8px", fontSize: "34px" },

  handwritten: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "18px",
    fontStyle: "italic",
    marginBottom: "32px",
  },

  imageWrap: {
    borderRadius: "22px",
    overflow: "hidden",
    marginBottom: "32px",
  },

  image: {
    width: "100%",
    height: "260px",
    objectFit: "contain",
  },

  message: { fontSize: "16px", lineHeight: "1.9" },

  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.25)",
    margin: "30px 0",
  },

  footerText: { fontSize: "14px", color: "rgba(255,255,255,0.75)" },

  lockTitle: { fontSize: "26px" },
  subText: { fontSize: "15px", marginBottom: "26px" },

  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.18)",
    color: "#fff",
    border: "1px solid transparent",
    marginBottom: "18px",
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #f6c1cc, #e8a1b3)",
    border: "none",
    cursor: "pointer",
  },

  error: { color: "#ffd1dc", marginBottom: "12px" },

  cornerImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "12px",
  },
};

/* ===================== ANIMATIONS + RESPONSIVE ===================== */

const animations = `
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

.cornerNav {
  width: 66px;
  height: 66px;
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.35);
  padding: 6px;
  cursor: pointer;
}

/* Desktop */
.desktopNav {
  position: absolute;
  bottom: 26px;
  right: 26px;
}

/* Mobile */
.mobileNav {
  display: none;
  margin: 26px auto 0;
}

@media (max-width: 600px) {
  .desktopNav { display: none; }
  .mobileNav { display: block; }
}
`;
