import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import './Hero.css';

gsap.registerPlugin(TextPlugin);

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const floatingElementsRef = useRef(null);

  // Function to create elastic text animation
  const createElasticTextAnimation = (element) => {
    if (!element) return;
    
    const theText = element;
    let newHTML = "";
    
    for (let i = 0; i < theText.innerText.length; i++) {
      newHTML += "<div>";
      if (theText.innerText[i] === " ") {
        newHTML += "&nbsp;";
      } else {
        newHTML += theText.innerText[i];
      }
      newHTML += "</div>";
    }
    
    theText.innerHTML = newHTML;
    
    gsap.fromTo(element.querySelectorAll("div"), {
      opacity: 0,
      y: 90
    }, {
      duration: 2,
      opacity: 1,
      y: 0,
      stagger: 0.03,
      ease: "elastic(1.2, 0.5)",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play reverse restart reverse",
        markers: false
      }
    });
  };

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const floatingElements = floatingElementsRef.current;

    // Apply elastic text animation with mobile safeguard
    const titleLines = title.querySelectorAll('.title-line-1, .title-line-2');
    titleLines.forEach(line => {
      createElasticTextAnimation(line);
    });

    // Additional animation for when scrolling back to top
    titleLines.forEach(line => {
      gsap.fromTo(line.querySelectorAll("div"), {
        opacity: 0,
        y: 90
      }, {
        duration: 2,
        opacity: 1,
        y: 0,
        stagger: 0.03,
        ease: "elastic(1.2, 0.5)",
        scrollTrigger: {
          trigger: hero,
          start: "top 90%",
          end: "top 10%",
          toggleActions: "play reverse restart reverse",
          markers: false
        }
      });
    });

    // Initial setup for other elements
    gsap.set([subtitle, cta], { opacity: 0, y: 50 });

    // Hero animations timeline
    const tl = gsap.timeline();

    tl.to(subtitle, {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: "power3.out",
      delay: 1 // Delay to let the title animation finish first
    })
    .to(cta, {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: "power3.out"
    }, "-=0.5");

    // Floating elements animation
    gsap.to(floatingElements.children, {
      y: -20,
      duration: 3,
      ease: "power2.inOut",
      stagger: 0.2,
      repeat: -1,
      yoyo: true
    });

    // Parallax effect for hero background
    gsap.to(hero, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Mouse move effect
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;

      gsap.to(floatingElements, {
        x: x,
        y: y,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero section">
      <div className="floating-elements" ref={floatingElementsRef}>
        <div className="floating-element element-1"></div>
        <div className="floating-element element-2"></div>
        <div className="floating-element element-3"></div>
        <div className="floating-element element-4"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <h1 ref={titleRef} className="hero-title">
            <div className="title-line-1">Transform Your Business</div>
            <div className="title-line-2">With AI Solutions</div>
          </h1>
          
          <p ref={subtitleRef} className="hero-subtitle">
            We specialize in AI automations, intelligent agents, and cutting-edge website development. 
            Let us help you build the future of your business.
          </p>
          
          <div ref={ctaRef} className="hero-actions">
            <a
              href="#contact"
              className="btn btn-large"
              onClick={(e) => {
                e.preventDefault();
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Start Your Project
            </a>
            <a
              href="#services"
              className="btn btn-secondary btn-large"
              onClick={(e) => {
                e.preventDefault();
                const el = document.querySelector('#services');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>
      
      <div className="hero-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">AI Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
