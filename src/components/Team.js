import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Team.css';

const fallbackImg = 'https://via.placeholder.com/400x520/0f0f23/FFFFFF?text=Team+Photo';

const photoUrls = [
  `${process.env.PUBLIC_URL}/Muhammad Bilal.jpg`,
  `${process.env.PUBLIC_URL}/Muhammad Yasir.jpg`,
  `${process.env.PUBLIC_URL}/Umer Abdullah.jpg`,
  `${process.env.PUBLIC_URL}/Zaid Bin Arif.jpg`,
  `${process.env.PUBLIC_URL}/Muhammad Hanzla.jpg`,
];

export default function Team() {
  const navigate = useNavigate();

  const splitIntoColumns = (arr, numCols) => {
    const cols = Array.from({ length: numCols }, () => []);
    arr.forEach((item, idx) => cols[idx % numCols].push(item));
    return cols;
  };

  const columns = splitIntoColumns([...photoUrls, ...photoUrls], 2); // duplicate for seamless loop

  return (
    <section id="team" className="section team">
      <div className="container team-grid">
        <div className="team-photos" aria-hidden>
          {columns.map((col, cIdx) => (
            <div className={`film-column film-column-${cIdx + 1}`} key={cIdx}>
              <div className="film-strip">
                {col.map((src, i) => (
                  <div
                    className="film-frame"
                    key={`${cIdx}-${i}`}
                    onMouseMove={(e) => {
                      const frame = e.currentTarget;
                      const rect = frame.getBoundingClientRect();
                      const cx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
                      const cy = (e.clientY - rect.top) / rect.height - 0.5;
                      const rotateY = cx * 10; // degrees
                      const rotateX = -cy * 6;
                      frame.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg)';
                    }}
                  >
                    <img
                      src={src}
                      alt="Team"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackImg;
                      }}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="team-copy">
          <h2 className="gradient-text team-title">Collaborate with our amazing team</h2>
          <p className="team-subtitle">
            Take a look at our team — the ones who dare to dream.
          </p>
          <button className="btn" onClick={() => navigate('/team')}>
            Meet the Team! →
          </button>
        </div>
      </div>
    </section>
  );
}


