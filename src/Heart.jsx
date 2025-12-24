import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import image from './assets/image.jpeg';
import video from './assets/video.mp4';

function Heart() {
  const [showImage, setShowImage] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show image after 3 seconds
    const timer = setTimeout(() => {
      setShowImage(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleBackToInvitation = () => {
    navigate('/name');
  };

  const handleVideoClick = () => {
    setShowVideo(true);
    setVideoPlaying(true);
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    setVideoPlaying(false);
  };

  const togglePlayPause = () => {
    const video = document.getElementById('loveVideo');
    if (video) {
      if (videoPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setVideoPlaying(!videoPlaying);
    }
  };

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #ff9a9e 100%)',
      padding: '2rem',
      position: 'relative',
      overflow: 'auto',
    },

    backButton: {
      position: 'fixed',
      top: '2rem',
      left: '2rem',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.9)',
      border: '2px solid rgba(139, 69, 19, 0.3)',
      color: '#8b4513',
      fontSize: '1.3rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
      zIndex: 3000,
      transition: 'all 0.3s ease',
    },

    container: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '4rem 2rem',
      position: 'relative',
      zIndex: 10,
    },

    header: {
      textAlign: 'center',
      marginBottom: '3rem',
    },

    mainTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '3.5rem',
      fontWeight: 900,
      color: '#8b4513',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)',
    },

    subtitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.5rem',
      color: '#5d3a1a',
      fontStyle: 'italic',
      marginBottom: '0.5rem',
    },

    divider: {
      width: '100px',
      height: '3px',
      background: 'linear-gradient(90deg, transparent, #8b4513, transparent)',
      margin: '2rem auto',
    },

    kavithaiContainer: {
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '3rem 2.5rem',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
      border: '2px solid rgba(139, 69, 19, 0.2)',
      marginBottom: '3rem',
      position: 'relative',
    },

    kavithaiTitle: {
      fontFamily: "'Noto Serif Tamil', serif",
      fontSize: '2rem',
      fontWeight: 700,
      color: '#8b4513',
      textAlign: 'center',
      marginBottom: '2rem',
    },

    kavithaiText: {
      fontFamily: "'Noto Serif Tamil', serif",
      fontSize: '1.5rem',
      lineHeight: 2.2,
      color: '#5d3a1a',
      textAlign: 'center',
      marginBottom: '1rem',
      animation: 'fadeIn 1s ease',
    },

    imageContainer: {
      marginTop: '3rem',
      textAlign: 'center',
      opacity: showImage ? 1 : 0,
      transform: showImage ? 'scale(1)' : 'scale(0.8)',
      transition: 'all 1.5s ease',
    },

    image: {
      maxWidth: '100%',
      width: '400px',
      height: '300px',
      objectFit: 'cover',
      borderRadius: '15px',
      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
      border: '3px solid white',
    },

    imageCaption: {
      fontFamily: "'Noto Serif Tamil', serif",
      fontSize: '1.2rem',
      color: '#8b4513',
      marginTop: '1rem',
      fontStyle: 'italic',
    },

    videoTrigger: {
      marginTop: '3rem',
      textAlign: 'center',
    },

    videoButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1.5rem 3rem',
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.5rem',
      fontWeight: 600,
      color: 'white',
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)',
      transition: 'all 0.3s ease',
      animation: 'pulse 2s ease-in-out infinite',
    },

    videoEmoji: {
      fontSize: '2rem',
      animation: 'heartbeat 1.5s ease-in-out infinite',
    },

    // Video Modal
    videoModal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.95)',
      display: showVideo ? 'flex' : 'none',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 4000,
      padding: '2rem',
      animation: 'fadeIn 0.5s ease',
    },

    videoContainer: {
      position: 'relative',
      maxWidth: '900px',
      width: '100%',
    },

    video: {
      width: '100%',
      borderRadius: '15px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
    },

    videoControls: {
      position: 'absolute',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '1rem',
      zIndex: 10,
    },

    controlButton: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.9)',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    },

    closeButton: {
      position: 'absolute',
      top: '-3rem',
      right: '0',
      width: '45px',
      height: '45px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.9)',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
      color: '#8b4513',
    },
  };

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Tamil:wght@400;600;700;900&family=Playfair+Display:wght@400;600;700;900&family=Cormorant+Garamond:wght@300;400;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Noto Serif Tamil', serif;
            overflow-x: hidden;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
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

          @keyframes heartbeat {
            0%, 100% {
              transform: scale(1);
            }
            25% {
              transform: scale(1.15);
            }
            50% {
              transform: scale(1);
            }
            75% {
              transform: scale(1.15);
            }
          }

          .back-button:hover {
            background: white;
            transform: scale(1.1);
          }

          .video-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(255, 107, 107, 0.6);
          }

          .control-button:hover {
            transform: scale(1.1);
            background: white;
          }

          .close-button:hover {
            transform: scale(1.1);
            background: white;
          }

          /* MOBILE RESPONSIVE */
          @media (max-width: 768px) {
            .container {
              padding: 3rem 1rem !important;
            }

            .back-button {
              top: 1rem !important;
              left: 1rem !important;
              width: 45px !important;
              height: 45px !important;
              font-size: 1.2rem !important;
            }

            .main-title {
              font-size: 2.5rem !important;
            }

            .subtitle {
              font-size: 1.2rem !important;
            }

            .kavithai-container {
              padding: 2rem 1.5rem !important;
            }

            .kavithai-title {
              font-size: 1.5rem !important;
              margin-bottom: 1.5rem !important;
            }

            .kavithai-text {
              font-size: 1.2rem !important;
              line-height: 2 !important;
            }

            .image {
              width: 100% !important;
              height: auto !important;
            }

            .image-caption {
              font-size: 1rem !important;
            }

            .video-button {
              font-size: 1.2rem !important;
              padding: 1.2rem 2.5rem !important;
            }

            .video-emoji {
              font-size: 1.5rem !important;
            }

            .video-modal {
              padding: 1rem !important;
            }

            .close-button {
              top: -2.5rem !important;
              width: 40px !important;
              height: 40px !important;
              font-size: 1.2rem !important;
            }

            .control-button {
              width: 45px !important;
              height: 45px !important;
              font-size: 1.2rem !important;
            }

            .video-controls {
              bottom: 1rem !important;
            }
          }

          @media (max-width: 480px) {
            .main-title {
              font-size: 2rem !important;
            }

            .subtitle {
              font-size: 1rem !important;
            }

            .kavithai-container {
              padding: 1.5rem 1rem !important;
            }

            .kavithai-title {
              font-size: 1.3rem !important;
            }

            .kavithai-text {
              font-size: 1.1rem !important;
              line-height: 1.8 !important;
            }

            .video-button {
              font-size: 1.1rem !important;
              padding: 1rem 2rem !important;
              gap: 0.5rem !important;
            }
          }
        `}
      </style>

      {/* BACK BUTTON */}
      <button
        className="back-button"
        style={styles.backButton}
        onClick={handleBackToInvitation}
        title="Back to Invitation"
      >
        ←
      </button>

      {/* MAIN PAGE */}
      <div style={styles.page}>
        <div style={styles.container} className="container">
          {/* Header */}
          <div style={styles.header}>
            <h1 className="main-title" style={styles.mainTitle}>
              Our Love Story
            </h1>
            <p className="subtitle" style={styles.subtitle}>
              A Magical Journey of Two Hearts
            </p>
            <div style={styles.divider} />
          </div>

          {/* Kavithai Container */}
          <div className="kavithai-container" style={styles.kavithaiContainer}>
            <h2 className="kavithai-title" style={styles.kavithaiTitle}>
              காதல் கவிதை - அற்புத பயணம்
            </h2>

            <p className="kavithai-text" style={styles.kavithaiText}>
              இரு உயிர்கள் சந்தித்தது தற்செயல் அல்ல,<br />
              விதியின் வரைபடத்தில் எழுதப்பட்ட கதை இது.
            </p>

            <p className="kavithai-text" style={styles.kavithaiText}>
              யாரும் எதிர்பாராத அற்புதம் நிகழ்ந்தது,<br />
              இரு இதயங்கள் ஒன்றாக துடிக்க ஆரம்பித்தது.
            </p>

            <p className="kavithai-text" style={styles.kavithaiText}>
              காதல் என்பது மந்திரம், மாயாஜாலம்,<br />
              உலகமே மாறிப்போகும் ஒரு புன்னகையில்.
            </p>

            <p className="kavithai-text" style={styles.kavithaiText}>
              கண்கள் பேசும் மொழி, மௌனத்தின் பாடல்,<br />
              நெஞ்சங்கள் கலக்கும் இனிய சங்கமம்.
            </p>

            <p className="kavithai-text" style={styles.kavithaiText}>
              நட்சத்திரங்கள் சாட்சி, நிலவு சான்று,<br />
              இந்த காதல் கதை நித்தியமாய் நிலைக்கும்.
            </p>

            <p className="kavithai-text" style={styles.kavithaiText}>
              இன்று முதல் என்றென்றும்,<br />
              ஒரு உயிர், ஒரு காதல், ஒரு வாழ்க்கை. 💕
            </p>

            {/* Image appears after 3 seconds */}
            <div style={styles.imageContainer} className="image-container">
              <img
                className="image"
                style={styles.image}
                src={image}
                alt="Love and Marriage"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600/ffb6c1/8b4513?text=Love+%26+Marriage';
                }}
              />
              <p className="image-caption" style={styles.imageCaption}>
                இரு உள்ளங்கள் ஒன்றாகும் புனித தருணம்
              </p>
            </div>

            {/* Video Trigger */}
            <div style={styles.videoTrigger}>
              <button
                className="video-button"
                style={styles.videoButton}
                onClick={handleVideoClick}
              >
                <span className="video-emoji" style={styles.videoEmoji}>❤️</span>
                <span>எங்கள் காதல் பயணத்தை பார்க்க</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* VIDEO MODAL */}
      <div style={styles.videoModal}>
        <div style={styles.videoContainer}>
          <button
            className="close-button"
            style={styles.closeButton}
            onClick={handleCloseVideo}
            title="Close"
          >
            ✕
          </button>

          <video
            id="loveVideo"
            style={styles.video}
            
            controls
            onEnded={() => setVideoPlaying(false)}
          >
            {/* Replace this with your actual video URL */}
            <source
              src={video}
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>


        </div>
      </div>
    </>
  );
}

export default Heart;