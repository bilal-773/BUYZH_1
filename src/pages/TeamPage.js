import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './TeamPage.css';

const fallbackImg = 'https://via.placeholder.com/400x520/0f0f23/FFFFFF?text=Team+Photo';


const profiles = [
  {
    name: 'Muhammad Bilal',
    role: 'CEO & Co‑Founder',
    img: `${process.env.PUBLIC_URL}/Muhammad Bilal.jpg`,
    bio:
      'Vision‑driven founder leading strategy, product and execution across the company.',
  },
  {
    name: 'Muhammad Yasir',
    role: 'Chief Operating Officer & Co‑Founder',
    img: `${process.env.PUBLIC_URL}/Muhammad Yasir.jpg`,
    bio:
      'Operations leader focused on scalable processes, partnerships, and day‑to‑day excellence.',
  },
  {
    name: 'Hafiz Muhammad Umer',
    role: 'Chief Strategy Officer & Co‑Founder',
    img: `${process.env.PUBLIC_URL}/Umer Abdullah.jpg`,
    bio:
      'Strategy and growth — aligning vision with disciplined, data‑backed plans.',
  },
  {
    name: 'Zaid Arif',
    role: 'Chief Technology Officer & Co‑Founder',
    img: `${process.env.PUBLIC_URL}/Zaid Bin Arif.jpg`,
    bio:
      'Engineering leadership, platform architecture, and product velocity.',
  },
  {
    name: 'Hanzala',
    role: 'Chief Financial Officer & Co‑Founder',
    img: `${process.env.PUBLIC_URL}/Muhammad Hanzla.jpg`,
    bio:
      'Financial stewardship, planning, and sustainable growth.',
  },
];

gsap.registerPlugin(ScrollTrigger);

export default function TeamPage() {
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.team-card'));

    // Staggered fade/slide-up entrance for cards
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: prefersReduced ? 0.2 : 0.8,
          ease: 'power3.out',
          stagger: prefersReduced ? 0 : 0.12,
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Count-up removed per request
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <div className="team-page">
      <div className="parallax-bg"></div>
      <Header />
      
      <main className="team-page-main">
        <section className="team-hero section">
          <div className="container">
            <div className="team-hero-content">
              <h1 className="team-hero-title">
                Meet Our <span className="gradient-text">Team</span>
              </h1>
              <p className="team-hero-subtitle">
                The brilliant minds behind BUYZH — passionate innovators dedicated to transforming businesses through AI.
              </p>
            </div>
          </div>
        </section>

        <section className="team-list section">
          <div className="container">
            <div className="team-card-grid" ref={gridRef}>
              {profiles.map((p, idx) => (
                <article className="team-card" key={p.name}>
                  <div className="avatar">
                    <img
                      src={p.img}
                      alt={p.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackImg;
                      }}
                    />
                  </div>
                  <h4 className="team-name">{p.name}</h4>
                  <div className="team-role-row">
                    <span className="team-role-chip">{p.role}</span>
                  </div>
                  <p className="team-bio">{p.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
