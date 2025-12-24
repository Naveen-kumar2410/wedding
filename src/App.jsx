import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [particles, setParticles] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 2 + 1,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // onClick function for Enter Experience button
  const handleEnterExperience = () => {
    navigate("/name");
  };

  const styles = {
    frontPage: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'radial-gradient(circle at 50% 50%, #0a0a0a 0%, #000000 100%)',
      padding: '2rem 1rem',
    },

    starsBackground: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
    },

    star: (particle) => ({
      position: 'absolute',
      left: `${particle.x}%`,
      top: `${particle.y}%`,
      width: `${particle.size}px`,
      height: `${particle.size}px`,
      background: 'white',
      borderRadius: '50%',
      boxShadow: `0 0 ${particle.size * 2}px rgba(255, 255, 255, 0.8)`,
      animation: `twinkle ${3 + particle.speed}s ease-in-out infinite`,
      animationDelay: `${particle.delay}s`,
    }),

    content: {
      position: 'relative',
      zIndex: 10,
      textAlign: 'center',
      animation: 'entranceFloat 3s ease-in-out infinite',
      transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
      transition: 'transform 0.3s ease-out',
      maxWidth: '600px',
      width: '100%',
    },

    logo: {
      width: '180px',
      height: '180px',
      margin: '0 auto 2.5rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '4.5rem',
      boxShadow: '0 0 60px rgba(102, 126, 234, 0.6), inset 0 0 40px rgba(255, 255, 255, 0.2)',
      animation: 'logoSpin 20s linear infinite, logoPulse 2s ease-in-out infinite',
      border: '4px solid rgba(255, 255, 255, 0.3)',
      position: 'relative',
    },

    logoGlow: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(102, 126, 234, 0.4) 0%, transparent 70%)',
      animation: 'pulse 2s ease-in-out infinite',
      filter: 'blur(20px)',
    },

    title: {
      fontFamily: "'Cinzel', serif",
      fontSize: '3.5rem',
      fontWeight: 900,
      background: 'linear-gradient(135deg, #ffffff 0%, #667eea 50%, #f093fb 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '1rem',
      textShadow: '0 0 40px rgba(102, 126, 234, 0.5)',
      letterSpacing: '3px',
    },

    subtitle: {
      fontFamily: "'Montserrat', sans-serif",
      fontSize: '1.1rem',
      color: 'rgba(255, 255, 255, 0.7)',
      marginBottom: '2.5rem',
      letterSpacing: '5px',
      textTransform: 'uppercase',
      fontWeight: 300,
    },

    enterButton: {
      padding: '1.3rem 3.5rem',
      fontFamily: "'Montserrat', sans-serif",
      fontSize: '1rem',
      fontWeight: 600,
      color: '#ffffff',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      border: '2px solid rgba(255, 255, 255, 0.3)',
      borderRadius: '50px',
      cursor: 'pointer',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
    },
  };

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Montserrat:wght@300;400;500;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Montserrat', sans-serif;
            overflow-x: hidden;
            background: #000;
          }

          @keyframes twinkle {
            0%, 100% {
              opacity: 1;
              transform: scale(1);
            }
            50% {
              opacity: 0.3;
              transform: scale(0.8);
            }
          }

          @keyframes entranceFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }

          @keyframes logoSpin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes logoPulse {
            0%, 100% {
              box-shadow: 0 0 60px rgba(102, 126, 234, 0.6), inset 0 0 40px rgba(255, 255, 255, 0.2);
            }
            50% {
              box-shadow: 0 0 100px rgba(102, 126, 234, 0.9), inset 0 0 60px rgba(255, 255, 255, 0.3);
            }
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }

          .enter-button:hover {
            transform: scale(1.05);
            box-shadow: 0 15px 50px rgba(102, 126, 234, 0.6);
          }

          .enter-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
            transition: left 0.5s;
          }

          .enter-button:hover::before {
            left: 100%;
          }

          /* TABLET RESPONSIVE */
          @media (max-width: 1024px) {
            .logo {
              width: 160px !important;
              height: 160px !important;
              font-size: 4rem !important;
            }

            .title {
              font-size: 3rem !important;
            }

            .subtitle {
              font-size: 1rem !important;
              letter-spacing: 4px !important;
            }
          }

          /* MOBILE RESPONSIVE */
          @media (max-width: 768px) {
            .content {
              animation: none !important;
              transform: none !important;
            }

            .logo {
              width: 140px !important;
              height: 140px !important;
              margin: 0 auto 2rem !important;
              font-size: 3.5rem !important;
              border: 3px solid rgba(255, 255, 255, 0.3) !important;
            }

            .title {
              font-size: 2.5rem !important;
              letter-spacing: 2px !important;
              margin-bottom: 0.8rem !important;
            }

            .subtitle {
              font-size: 0.95rem !important;
              letter-spacing: 3px !important;
              margin-bottom: 2rem !important;
            }

            .enter-button {
              font-size: 0.95rem !important;
              padding: 1.2rem 3rem !important;
              letter-spacing: 2px !important;
            }

            .front-page {
              padding: 1.5rem 1rem !important;
            }
          }

          /* SMALL MOBILE */
          @media (max-width: 480px) {
            .logo {
              width: 120px !important;
              height: 120px !important;
              margin: 0 auto 1.5rem !important;
              font-size: 3rem !important;
            }

            .title {
              font-size: 2rem !important;
              letter-spacing: 1px !important;
            }

            .subtitle {
              font-size: 0.85rem !important;
              letter-spacing: 2px !important;
              margin-bottom: 1.5rem !important;
            }

            .enter-button {
              font-size: 0.9rem !important;
              padding: 1.1rem 2.5rem !important;
            }
          }

          /* EXTRA SMALL MOBILE */
          @media (max-width: 360px) {
            .logo {
              width: 100px !important;
              height: 100px !important;
              font-size: 2.5rem !important;
            }

            .title {
              font-size: 1.8rem !important;
            }

            .subtitle {
              font-size: 0.8rem !important;
            }

            .enter-button {
              font-size: 0.85rem !important;
              padding: 1rem 2rem !important;
            }
          }
        `}
      </style>

      {/* FRONT PAGE */}
      <div className="front-page" style={styles.frontPage}>
        <div style={styles.starsBackground}>
          {particles.map(particle => (
            <div key={particle.id} style={styles.star(particle)} />
          ))}
        </div>

        <div className="content" style={styles.content}>
          <div className="logo" style={styles.logo}>
            <div style={styles.logoGlow} />
            💝
          </div>
          <h1 className="title" style={styles.title}>
            Wedding Invitation
          </h1>
          <p className="subtitle" style={styles.subtitle}>
            A Journey of Love
          </p>
          <button
            className="enter-button"
            style={styles.enterButton}
            onClick={handleEnterExperience}
          >
            Save The Date 💍
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;