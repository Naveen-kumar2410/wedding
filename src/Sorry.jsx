import { useEffect, useRef, useState } from "react";
import sry from "./assets/sry.jpeg";
import MaruJenmam from "./assets/MaruJenmam.mp3";
import Yarpizhai from "./assets/yarpizhai.mp4";

export default function Sorry() {
  const bgAudioRef = useRef(null);
  const yarpizhaiRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (bgAudioRef.current) {
      bgAudioRef.current.volume = 0.35;
      bgAudioRef.current.play().catch(() => {});
    }
  }, []);

  /* Play / Pause toggle */
  const toggleYarpizhai = () => {
    if (!yarpizhaiRef.current) return;

    if (isPlaying) {
      yarpizhaiRef.current.pause();
    } else {
      yarpizhaiRef.current.volume = 0.5;
      yarpizhaiRef.current.play().catch(() => {});
    }

    setIsPlaying(!isPlaying);
  };

  /* WhatsApp redirect */
  const openWhatsApp = () => {
    const phoneNumber = "97334042089";
    const message = encodeURIComponent(
      "I accept your apology and leave the past behind🖤 Love you Da Mams 🫂💋"
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div style={styles.page}>
      <style>{animations}</style>

      {/* background music */}
      <audio ref={bgAudioRef} src={MaruJenmam} />

      {/* Back Arrow */}
      <button style={styles.backArrow} onClick={() => window.history.back()}>
        ←
      </button>

      <div style={styles.container}>
        {/* Image */}
        <div style={styles.imageWrap}>
          <img src={sry} alt="Sorry" style={styles.image} />
        </div>

        {/* Text */}
        <div style={styles.textBlock}>
          <h1 style={styles.title}>மன்னிப்பு</h1>

          <p>
            ரொம்ப தப்புப் பண்ணிட்டேன்… <br />
            என்னையறியாமலே <br />
            உன்னிடம் இருந்த என் அன்பை <br />
            உனக்கு காட்டாமலே <br />
            உன்னைவிட்டு விலகி வந்தேன்.
          </p>

          <p>
            ஏன் அப்படி செய்தேன் <br />
            என்று இன்னும் எனக்கே தெரியவில்லை. <br />
            ஆனால் அந்த ஒரு தவறு <br />
            என்னை வருடங்களாய் <br />
            மௌனமாய் தண்டிக்கிறது.
          </p>

          <p>
            2022… <br />
            சண்டைகள், புரியாத கோபங்கள், <br />
            வார்த்தைகளாய் மாறாத வலி… <br />
            அன்பை விட <br />
            அகங்காரம் ஜெயித்த காலம்.
          </p>

          <p>
            ஆனால் விதி <br />
            நம்மளை விடவில்லை.
          </p>

          <p>
            2025-ல், Airport-ல <br />
            அந்த ஒரு பார்வை… <br />
            பல வருட வலிகளையும் <br />
            ஒரே நொடியில <br />
            மீண்டும் உயிரோடு கொண்டுவந்தது.
          </p>

          <p>
            Dec 14… எங்கேஜ்மென்ட். <br />
            பழைய காயங்கள் <br />
            புதிய நம்பிக்கையைப் பார்த்து <br />
            மௌனமாய் நின்ற நாள்.
          </p>

          <p>
            ஒரு நிமிடம்கூட <br />
            என்னை விட்டுப் பிரியாமல் <br />
            என் பக்கமே நின்ற நீ… <br />
            ஆனால் நான் மட்டும் <br />
            உன் மனசிலிருந்து <br />
            நடந்து போனவன்.
          </p>

          <p>
            இன்று அதற்காக <br />
            ஒவ்வொரு நாளும் <br />
            வருந்துகிறேன்.
          </p>

          <p>
            இறைவா, <br />
            என் கர்மாவின் விளைவு <br />
            இவ்வளவு கடினமா? <br />
            இப்படியொரு பெண்ணை <br />
            நான் அப்போது <br />
            எப்படி விலகினேன்?
          </p>

          <p>
            நான் செய்த எல்லா தவறுகளையும் <br />
            இன்று உணர்வுப் பொறுப்புடன் <br />
            ஏற்றுக்கொள்கிறேன். <br />
            உன்னிடம் தலை குனிந்து <br />
            மன்னிப்பு கேட்கிறேன்.
          </p>

          <p>
            என்னை <br />
            ஒரு சிறு பிள்ளையாய் நினைத்து <br />
            என் அறியாமையை மன்னித்து <br />
            மீண்டும் <br />
            என்னை ஏற்றுக் கொள்வாயா?
          </p>

          {/* Play / Pause */}
          <div style={styles.playWrap}>
            <audio ref={yarpizhaiRef} src={Yarpizhai} />
            <button style={styles.playBtn} onClick={toggleYarpizhai}>
              {isPlaying ? "⏸" : "▶"}
            </button>
          </div>

          {/* Signature */}
          <p style={styles.signature}>
            sincerely,
            <br />
            <span onClick={openWhatsApp} style={styles.whatsAppLink}>
              Selvam 🖤 Bhuvi
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, #2a0b35 0%, #120015 70%)",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    fontFamily: "'Poppins', sans-serif",
    color: "#f3e9f4",
  },

  backArrow: {
    position: "fixed",
    top: "16px",
    left: "16px",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
  },

  container: {
    maxWidth: "520px",
    width: "100%",
    animation: "fadeIn 2.2s ease",
  },

  imageWrap: {
    borderRadius: "22px",
    overflow: "hidden",
    marginBottom: "42px",
    boxShadow: "0 30px 90px rgba(0,0,0,0.6)",
  },

  image: {
    width: "100%",
    height: "680px",
    objectFit: "cover",
  },

  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "34px",
    marginBottom: "26px",
  },

  textBlock: {
    fontSize: "16.5px",
    lineHeight: "2",
  },

  playWrap: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "30px",
  },

  playBtn: {
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.4)",
    background: "transparent",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
  },

  signature: {
    marginTop: "40px",
    fontSize: "22px",
    fontStyle: "italic",
    opacity: 0.85,
  },

  whatsAppLink: {
    cursor: "pointer",
    textDecoration: "underline",
    color: "#e9d7ec",
  },
};

/* ===================== ANIMATIONS + GAP FIX ===================== */

const animations = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.textBlock p {
  margin-bottom: 24px;
}

@media (max-width: 600px) {
  img {
    height: 420px !important;
  }
}
`;
