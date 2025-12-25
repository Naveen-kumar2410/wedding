import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import HeartImg from './assets/HeartImg.jpeg';
import HeartImg2 from './assets/HeartImg2.jpeg';
import HeartSong from './assets/HeartSong.mp3';
import video from './assets/video.mp4';

function Heart() {
  const [showImage, setShowImage] = useState(false);
  const [showBlackHeart, setShowBlackHeart] = useState(false);
  const [showSecondImage, setShowSecondImage] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef(null);

  useEffect(() => {
    const imgTimer = setTimeout(() => setShowImage(true), 10000);
    const heartTimer = setTimeout(() => {
      setShowBlackHeart(true);

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0;
        audioRef.current.play().catch(() => {});
        let v = 0;
        const fade = setInterval(() => {
          v += 0.05;
          audioRef.current.volume = v;
          if (v >= 0.6) clearInterval(fade);
        }, 200);
      }
    }, 14000);

    const secondImgTimer = setTimeout(() => {
      setShowBlackHeart(false);
      setShowSecondImage(true);
    }, 18000);

    return () => {
      clearTimeout(imgTimer);
      clearTimeout(heartTimer);
      clearTimeout(secondImgTimer);
    };
  }, []);

  return (
    <>
      <style>{`
        body { font-family: 'Noto Serif Tamil', serif; }

        @keyframes heartZoom {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .black-heart-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 6000;
        }

        .black-heart {
          font-size: min(45vw, 200px);
          animation: heartZoom 3s ease forwards;
        }

        .rose {
          position: fixed;
          bottom: -40px;
          font-size: 20px;
          animation: roseFloat 6s linear infinite;
        }

        @keyframes roseFloat {
          from { transform: translateY(0); opacity: 0; }
          to { transform: translateY(-120vh); opacity: 1; }
        }

        .second-image {
          text-align: center;
          animation: reveal 1.8s ease forwards;
        }

        @keyframes reveal {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 600px) {
          h1 { font-size: 2rem !important; }
          p { font-size: 1.15rem !important; }
        }
      `}</style>

      <audio ref={audioRef} src={HeartSong} />

      {/* BACK */}
      <button
        onClick={() => navigate('/name')}
        style={{
          position: 'fixed',
          top: '1rem',
          left: '1rem',
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          border: 'none',
          fontSize: '1.2rem',
          zIndex: 3000,
        }}
      >
        ←
      </button>

      {/* PAGE */}
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg,#ffecd2,#fcb69f,#ff9a9e)',
          padding: '2rem 1rem',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '3rem' }}>Our Forever Begins</h1>
            <p style={{ fontSize: '1.3rem' }}>From Forgiveness to Forever</p>
          </div>

          <div
            style={{
              background: '#fff',
              padding: '2rem',
              borderRadius: '18px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.25)',
            }}
          >
            {[
              `தவறுகள் இருந்தாலும்,\nஅன்பு மட்டும் எப்போதும் குறையவில்லை.`,
              `மௌனங்கள் நம்மை பிரித்தாலும்,\nவிதி நம்மளை விட்டுவிடவில்லை.`,
              `மன்னிப்பு ஒரு முடிவல்ல,\nஅது ஒரு புதிய தொடக்கம்.`,
              `காதல் தோற்றதில்லை,\nஅது காத்திருந்தது.`,
              `இன்று அந்த காத்திருப்பின் முடிவில்,\nஒரே வாழ்க்கை. 💍🖤`,
            ].map((t, i) => (
              <p key={i} style={{ textAlign: 'center', lineHeight: 2 }}>
                {t.split('\n').map((l, j) => (
                  <span key={j}>{l}<br /></span>
                ))}
              </p>
            ))}

            {showImage && (
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <img
                  src={HeartImg}
                  style={{ width: '100%', maxWidth: '340px', borderRadius: '16px' }}
                />
              </div>
            )}

            {showSecondImage && (
              <div className="second-image" style={{ marginTop: '2.5rem' }}>
                <img
                  src={HeartImg2}
                  style={{ width: '100%', maxWidth: '360px', borderRadius: '18px' }}
                />
                <p style={{ marginTop: '1rem' }}>
                  💍 எங்கள் காதல் – இன்று உறுதியானது
                </p>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <button
                onClick={() => setShowVideo(true)}
                style={{
                  padding: '1rem 2.2rem',
                  borderRadius: '40px',
                  border: 'none',
                  fontSize: '1.1rem',
                  background: 'linear-gradient(135deg,#ff6b6b,#ee5a6f)',
                  color: '#fff',
                }}
              >
                🖤 Engagement Memories
              </button>
            </div>
          </div>
        </div>
      </div>

      {showBlackHeart && (
        <div className="black-heart-overlay">
          <div className="black-heart">🖤</div>
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="rose"
              style={{ left: `${Math.random() * 100}%`, animationDelay: `${i}s` }}
            >
              🌹
            </span>
          ))}
        </div>
      )}

      {/* VIDEO */}
      {showVideo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 8000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div style={{ width: '100%', maxWidth: '700px' }}>
            <video
              src={video}
              controls
              autoPlay
              style={{
                width: '100%',
                maxHeight: '70vh',
                borderRadius: '14px',
              }}
            />
            <button
              onClick={() => setShowVideo(false)}
              style={{
                marginTop: '1rem',
                width: '100%',
                padding: '0.7rem',
                borderRadius: '30px',
                border: 'none',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Heart;
