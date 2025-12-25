import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Invitation() {
  // Check sessionStorage to see if invitation was already opened
  const getInitialRevealState = () => {
    try {
      return sessionStorage.getItem('invitationOpened') === 'true';
    } catch (e) {
      return false;
    }
  };

  const [showModal, setShowModal] = useState(false);
  const [namesRevealed, setNamesRevealed] = useState(getInitialRevealState());
  const [hearts, setHearts] = useState([]);
  const [modalAnimating, setModalAnimating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Generate floating hearts - fewer on mobile
    const isMobile = window.innerWidth <= 768;
    const heartCount = isMobile ? 300 : 500; // Less frequent on mobile for better visibility

    const interval = setInterval(() => {
      setHearts(prev => [...prev, {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        delay: 0,
        duration: 6 + Math.random() * 3, // Slower on mobile
        size: isMobile ? 25 + Math.random() * 15 : 20 + Math.random() * 20, // Bigger on mobile
      }]);
    }, heartCount);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Clean up old hearts
    const cleanup = setInterval(() => {
      setHearts(prev => prev.slice(-20)); // Keep fewer hearts
    }, 3000);

    return () => clearInterval(cleanup);
  }, []);

  const handleRevealClick = () => {
    setShowModal(true);
    setModalAnimating(true);

    // Auto-close modal and reveal names after animation
    setTimeout(() => {
      setShowModal(false);
      setNamesRevealed(true);
      setModalAnimating(false);
      // Store in sessionStorage so it persists during the session
      try {
        sessionStorage.setItem('invitationOpened', 'true');
      } catch (e) {
        console.log('SessionStorage not available');
      }
    }, 6000);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleHeartClick = () => {
    // Navigate to a new page when heart is clicked
    navigate('/love-story');
    console.log('Heart clicked - navigating to love story page');
  };

  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #2c1810 0%, #1a0f0a 50%, #0d0705 100%)',
      padding: '2rem 1rem',
    },

    backButton: {
      position: 'fixed',
      top: '1.5rem',
      left: '1.5rem',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      color: 'white',
      fontSize: '1.3rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
      zIndex: 3000,
      transition: 'all 0.3s ease',
    },

    heartsContainer: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      zIndex: 5, // Below card but visible
    },

    heart: (heart) => ({
      position: 'absolute',
      fontSize: `${heart.size}px`,
      left: `${heart.left}%`,
      bottom: '-50px',
      color: '#ff6b9d',
      opacity: 0.8, // Increased opacity for better visibility
      animation: `floatHeart ${heart.duration}s linear`,
      animationDelay: `${heart.delay}s`,
      filter: 'drop-shadow(0 0 10px rgba(255, 107, 157, 0.8))',
      textShadow: '0 0 5px rgba(255, 107, 157, 0.5)',
    }),

    invitationCard: {
      position: 'relative',
      zIndex: 10, // Above hearts
      maxWidth: '850px',
      width: '100%',
      background: 'linear-gradient(135deg, #fdfbf7 0%, #f5f1eb 100%)',
      padding: '4rem 3rem 2.5rem 3rem',
      borderRadius: '20px',
      boxShadow: '0 40px 100px rgba(0, 0, 0, 0.6)',
      border: '1px solid rgba(139, 69, 19, 0.2)',
      textAlign: 'center',
      animation: 'fadeInUp 1.5s ease',
    },

    ornament: {
      position: 'absolute',
      fontSize: '2.5rem',
      opacity: 0.3,
      color: '#8b4513',
    },

    ornamentTL: {
      top: '15px',
      left: '15px',
    },

    ornamentTR: {
      top: '15px',
      right: '15px',
    },

    ornamentBL: {
      bottom: '15px',
      left: '15px',
    },

    ornamentBR: {
      bottom: '15px',
      right: '15px',
    },

    title: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '2.2rem',
      fontWeight: 700,
      color: '#5d3a1a',
      marginBottom: '1.5rem',
      letterSpacing: '3px',
      textTransform: 'uppercase',
    },

    divider: {
      width: '80px',
      height: '2px',
      background: '#8b4513',
      margin: '1.5rem auto',
      position: 'relative',
    },

    dividerDot: {
      position: 'absolute',
      width: '6px',
      height: '6px',
      background: '#8b4513',
      borderRadius: '50%',
      top: '-2px',
      left: '50%',
      transform: 'translateX(-50%)',
    },

    namesSection: {
      margin: '2.5rem 0',
      minHeight: '100px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },

    revealButton: {
      padding: '1rem 3rem',
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.2rem',
      fontWeight: 600,
      color: '#5d3a1a',
      background: 'transparent',
      border: '2px solid #8b4513',
      borderRadius: '50px',
      cursor: 'pointer',
      letterSpacing: '2px',
      transition: 'all 0.4s ease',
      position: 'relative',
      overflow: 'hidden',
    },

    namesContainer: {
      opacity: namesRevealed ? 1 : 0,
      transform: namesRevealed ? 'scale(1)' : 'scale(0.8)',
      transition: 'all 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
    },

    coupleName: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '3rem',
      fontWeight: 700,
      color: '#5d3a1a',
      letterSpacing: '2px',
      display: 'inline-block',
    },

    ampersand: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '2.5rem',
      color: '#8b4513',
      margin: '0 1.5rem',
      fontStyle: 'italic',
      display: 'inline-block',
    },

    message: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.2rem',
      color: '#6b4423',
      margin: '1.5rem 0',
      lineHeight: 1.8,
      fontStyle: 'italic',
    },

    details: {
      margin: '2.5rem 0 1.5rem 0',
    },

    detailText: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.1rem',
      color: '#5d3a1a',
      margin: '0.8rem 0',
      lineHeight: 1.8,
    },

    dateBox: {
      display: 'inline-block',
      padding: '0.9rem 2.5rem',
      background: '#f5f1eb',
      border: '2px solid #8b4513',
      borderRadius: '10px',
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
      fontSize: '1.1rem',
      color: '#5d3a1a',
      letterSpacing: '2px',
      margin: '1.5rem 0',
    },

    // Red Heart at Bottom Center Inside Card
    bottomHeart: {
      fontSize: '2.5rem',
      color: '#ff0000',
      cursor: 'pointer',
      marginTop: '1.5rem',
      marginBottom: '0.5rem',
      display: 'inline-block',
      transition: 'transform 0.3s ease',
    },

    // MODAL
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.95)',
      display: showModal ? 'flex' : 'none',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      animation: 'fadeIn 0.8s ease',
      padding: '2rem 1rem',
    },

    modalContent: {
      position: 'relative',
      textAlign: 'center',
      maxWidth: '700px',
      width: '100%',
      padding: '2rem 1rem',
    },

    modalEnvelope: {
      position: 'relative',
      width: '100%',
      maxWidth: '400px',
      height: '300px',
      margin: '0 auto',
      animation: 'envelopeFloat 3s ease-in-out infinite',
    },

    envelopeBody: {
      position: 'absolute',
      width: '100%',
      height: '200px',
      background: 'linear-gradient(135deg, #f5e6d3 0%, #d4c5b0 100%)',
      borderRadius: '10px',
      bottom: 0,
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
      border: '3px solid #8b4513',
    },

    envelopeFlap: {
      position: 'absolute',
      width: '100%',
      height: '200px',
      background: 'linear-gradient(135deg, #d4c5b0 0%, #f5e6d3 100%)',
      bottom: '200px',
      clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
      transformOrigin: 'bottom',
      animation: modalAnimating ? 'flapOpen 2s ease forwards' : 'none',
      border: '3px solid #8b4513',
      borderBottom: 'none',
      zIndex: 10,
    },

    letterPaper: {
      position: 'absolute',
      width: '80%',
      maxWidth: '320px',
      height: '420px',
      background: 'linear-gradient(135deg, #fdfbf7 0%, #f5f1eb 100%)',
      left: '50%',
      bottom: '20px',
      transform: 'translateX(-50%)',
      borderRadius: '8px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
      border: '2px solid #8b4513',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      animation: modalAnimating ? 'letterRise 2s ease 2s forwards' : 'none',
      zIndex: 5,
    },

    letterContent: {
      animation: modalAnimating ? 'contentFade 1.5s ease 3.5s forwards' : 'none',
      opacity: 0,
    },

    letterIcon: {
      fontSize: '3.5rem',
      marginBottom: '1rem',
      filter: 'drop-shadow(0 5px 15px rgba(139, 69, 19, 0.3))',
    },

    letterTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.8rem',
      fontWeight: 700,
      color: '#5d3a1a',
      marginBottom: '1rem',
      letterSpacing: '2px',
    },

    letterNames: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '2rem',
      fontWeight: 900,
      color: '#5d3a1a',
      marginBottom: '1rem',
      letterSpacing: '2px',
    },

    letterMessage: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1rem',
      color: '#6b4423',
      fontStyle: 'italic',
      lineHeight: 1.6,
    },
  };

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Cormorant+Garamond:wght@300;400;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Cormorant Garamond', serif;
            overflow-x: hidden;
          }

          @keyframes floatHeart {
            0% {
              transform: translateY(0) rotate(0deg) scale(1);
              opacity: 0;
            }
            10% {
              opacity: 0.8;
            }
            90% {
              opacity: 0.8;
            }
            100% {
              transform: translateY(-120vh) rotate(360deg) scale(1.5);
              opacity: 0;
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(50px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes envelopeFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }

          @keyframes flapOpen {
            0% {
              transform: rotateX(0deg);
            }
            100% {
              transform: rotateX(-180deg);
            }
          }

          @keyframes letterRise {
            0% {
              bottom: 20px;
              transform: translateX(-50%) translateY(0);
            }
            100% {
              bottom: 20px;
              transform: translateX(-50%) translateY(-80px);
            }
          }

          @keyframes contentFade {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          .back-button:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: scale(1.1);
          }

          .reveal-button:hover {
            background: #8b4513;
            color: #fdfbf7;
            transform: scale(1.05);
          }

          .reveal-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(139, 69, 19, 0.2), transparent);
            transition: left 0.5s;
          }

          .reveal-button:hover::before {
            left: 100%;
          }

          .bottom-heart:hover {
            transform: scale(1.2);
          }

          /* MOBILE RESPONSIVE */
          @media (max-width: 768px) {
            .invitation-card {
              padding: 3rem 1.5rem 2rem 1.5rem !important;
              border-radius: 15px !important;
            }

            .back-button {
              top: 1rem !important;
              left: 1rem !important;
              width: 45px !important;
              height: 45px !important;
              font-size: 1.2rem !important;
            }

            .ornament {
              font-size: 2rem !important;
            }

            .ornament-tl, .ornament-tr, .ornament-bl, .ornament-br {
              display: none;
            }

            .title {
              font-size: 1.6rem !important;
              letter-spacing: 2px !important;
              margin-bottom: 1rem !important;
            }

            .couple-name {
              font-size: 2rem !important;
              display: block !important;
              margin: 0.5rem 0 !important;
            }

            .ampersand {
              font-size: 2rem !important;
              margin: 0.5rem 0 !important;
              display: block !important;
            }

            .message {
              font-size: 1.1rem !important;
              margin: 1rem 0 !important;
            }

            .message br {
              display: none;
            }

            .date-box {
              font-size: 1rem !important;
              padding: 0.8rem 2rem !important;
              margin: 1rem 0 !important;
            }

            .detail-text {
              font-size: 1rem !important;
              margin: 0.6rem 0 !important;
            }

            .bottom-heart {
              font-size: 2rem !important;
              margin-top: 1rem !important;
            }

            .reveal-button {
              font-size: 1.1rem !important;
              padding: 0.9rem 2.5rem !important;
            }

            /* Modal Mobile */
            .modal-envelope {
              max-width: 280px !important;
              height: 250px !important;
            }

            .envelope-body {
              height: 160px !important;
            }

            .envelope-flap {
              height: 160px !important;
              bottom: 160px !important;
            }

            .letter-paper {
              width: 90% !important;
              max-width: 240px !important;
              height: 350px !important;
              padding: 1.2rem !important;
            }

            .letter-icon {
              font-size: 2.5rem !important;
            }

            .letter-title {
              font-size: 1.4rem !important;
            }

            .letter-names {
              font-size: 1.6rem !important;
            }

            .letter-message {
              font-size: 0.95rem !important;
            }
          }

          /* Extra Small Mobile */
          @media (max-width: 480px) {
            .invitation-card {
              padding: 2.5rem 1.2rem 1.5rem 1.2rem !important;
            }

            .title {
              font-size: 1.4rem !important;
            }

            .couple-name {
              font-size: 1.8rem !important;
            }

            .ampersand {
              font-size: 1.8rem !important;
            }

            .message {
              font-size: 1rem !important;
            }

            .date-box {
              font-size: 0.95rem !important;
              padding: 0.7rem 1.5rem !important;
            }

            .detail-text {
              font-size: 0.95rem !important;
            }

            .bottom-heart {
              font-size: 1.8rem !important;
            }

            .modal-envelope {
              max-width: 240px !important;
              height: 220px !important;
            }

            .letter-paper {
              height: 320px !important;
            }
          }
        `}
      </style>

      {/* BACK BUTTON */}
      <button
        className="back-button"
        style={styles.backButton}
        onClick={handleBackToHome}
        title="Back to Home"
      >
        ←
      </button>

      {/* MAIN PAGE */}
      <div style={styles.page}>
        {/* Floating Hearts Background - Behind Card */}
        <div style={styles.heartsContainer}>
          {hearts.map(heart => (
            <div key={heart.id} style={styles.heart(heart)}>
              ❤️
            </div>
          ))}
        </div>

        <div style={styles.invitationCard} className="invitation-card">
          {/* Corner Ornaments */}
          <div className="ornament ornament-tl" style={{ ...styles.ornament, ...styles.ornamentTL }}>❋</div>
          <div className="ornament ornament-tr" style={{ ...styles.ornament, ...styles.ornamentTR }}>❋</div>
          <div className="ornament ornament-bl" style={{ ...styles.ornament, ...styles.ornamentBL }}>❋</div>
          <div className="ornament ornament-br" style={{ ...styles.ornament, ...styles.ornamentBR }}>❋</div>

          <h1 className="title" style={styles.title}>
            Wedding Invitation
          </h1>

          <div style={styles.divider}>
            <div style={styles.dividerDot} />
          </div>

          <div style={styles.namesSection}>
            {!namesRevealed ? (
              <button
                className="reveal-button"
                style={styles.revealButton}
                onClick={handleRevealClick}
              >
                Open Invitation
              </button>
            ) : (

              <div style={styles.namesContainer}>
                <span className="couple-name" style={styles.coupleName}>
                  <span
                    
                    style={{
                      cursor: "pointer",
                      color: "#0f0d0eff",
                      fontWeight: "bold"
                    }}
                    title="Go to Password page"
                  >
                    S
                  </span>
                  elvam
                </span>

                <span className="ampersand" style={styles.ampersand}>
                  &
                </span>

                <span className="couple-name" style={styles.coupleName}>
                  <span
                    onClick={() => navigate("/password")}
                    style={{
                      cursor: "pointer",
                      color: "#0f0f0fff",
                      fontWeight: "bold"
                    }}
                    title="Go to Password page"
                  >
                    B
                  </span>
                  huvaneshwari
                </span>
              </div>

            )}
          </div>

          <div style={styles.divider}>
            <div style={styles.dividerDot} />
          </div>

          <p className="message" style={styles.message}>
            Together with their families, request the honor of your presence<br />
            at the celebration of their marriage
          </p>

          <div style={styles.details}>
            <div className="date-box" style={styles.dateBox}>
              02nd February 2027
            </div>

            <p className="detail-text" style={styles.detailText}>
              <strong>Venue:</strong> [A&B, Maadur,kallakurichi]
            </p>
            <p className="detail-text" style={styles.detailText}>
              <strong>Time:</strong> [4:30 AM onwards]
            </p>
          </div>

          {/* Red Heart at Bottom Center - Inside Card */}
          <div
            className="bottom-heart"
            style={styles.bottomHeart}
            onClick={handleHeartClick}
            title="Click to view our love story"
          >
            🖤
          </div>
        </div>
      </div>

      {/* MODAL - Cinematic Envelope Opening */}
      <div style={styles.modalOverlay}>
        <div style={styles.modalContent}>
          <div className="modal-envelope" style={styles.modalEnvelope}>
            {/* Envelope Flap */}
            <div className="envelope-flap" style={styles.envelopeFlap} />

            {/* Envelope Body */}
            <div className="envelope-body" style={styles.envelopeBody} />

            {/* Letter Inside */}
            <div className="letter-paper" style={styles.letterPaper}>
              <div style={styles.letterContent}>
                <div className="letter-icon" style={styles.letterIcon}>💕</div>
                <h2 className="letter-title" style={styles.letterTitle}>
                  You're Invited
                </h2>
                <div className="letter-names" style={styles.letterNames}>
                  Selvam & Bhuvaneshwari
                </div>
                <p className="letter-message" style={styles.letterMessage}>
                  Join us as we begin our journey together
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Invitation;