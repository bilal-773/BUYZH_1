import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './About.css';

const About = () => {
  const aboutRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    try {
      const about = aboutRef.current;
      const content = contentRef.current;
      const stats = statsRef.current;

      if (!about || !content || !stats) return;

      // Content animation
      gsap.fromTo(content.children, 
        { 
          opacity: 0, 
          x: -100 
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: about,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Stats counter animation
      const statNumbers = stats.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2;
        
        gsap.fromTo(stat, 
          { textContent: 0 },
          {
            textContent: target,
            duration: duration,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: stat,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

    } catch (error) {
      console.log('About animation error:', error);
    }

  }, []);

  return (
    <section id="about" ref={aboutRef} className="about section">
      <div className="container">
        <div className="about-content" ref={contentRef}>
          <div className="about-text">
            <h2 className="section-title">
              About <span className="gradient-text">BUYZH</span>
            </h2>
            <p className="about-description">
              We are a forward-thinking technology company specializing in AI-powered solutions 
              that transform businesses and drive innovation. Our team combines cutting-edge 
              artificial intelligence with modern web development to create solutions that 
              not only meet today's needs but anticipate tomorrow's challenges.
            </p>
            <p className="about-description">
              With years of experience in AI automation, intelligent agents, and web development, 
              we help businesses of all sizes leverage the power of artificial intelligence 
              to streamline operations, enhance customer experiences, and achieve sustainable growth.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">🚀</div>
                <div className="feature-content">
                  <h4>Innovation First</h4>
                  <p>We stay ahead of the curve with the latest AI technologies</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <div className="feature-content">
                  <h4>Results Driven</h4>
                  <p>Every solution is designed to deliver measurable business impact</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🤝</div>
                <div className="feature-content">
                  <h4>Partnership Focused</h4>
                  <p>We work closely with clients to ensure success at every step</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="visual-container">
              <div className="floating-card card-1">
                <div className="card-icon">🤖</div>
                <div className="card-text">AI Automation</div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">🧠</div>
                <div className="card-text">Intelligent Agents</div>
              </div>
              <div className="floating-card card-3">
                <div className="card-icon">💻</div>
                <div className="card-text">Web Development</div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-stats" ref={statsRef}>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number" data-target="500">0</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" data-target="50">0</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" data-target="99">0</div>
              <div className="stat-label">Success Rate (%)</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" data-target="24">0</div>
              <div className="stat-label">Hours Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
