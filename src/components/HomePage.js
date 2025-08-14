import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import About from './About';
import Team from './Team';
import Contact from './Contact';
import Footer from './Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  const appRef = useRef(null);

  useEffect(() => {
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      try {
        // Initialize GSAP animations
        if (appRef.current) {
          const ctx = gsap.context(() => {
            // Smooth reveal animations for sections
            gsap.utils.toArray('.section').forEach((section, i) => {
              gsap.fromTo(section, 
                { 
                  opacity: 0, 
                  y: 100 
                },
                {
                  opacity: 1,
                  y: 0,
                  duration: 1,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                  }
                }
              );
            });

            // Parallax effect for background elements
            const parallaxBg = document.querySelector('.parallax-bg');
            if (parallaxBg) {
              gsap.to('.parallax-bg', {
                yPercent: -50,
                ease: "none",
                scrollTrigger: {
                  trigger: appRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true
                }
              });
            }
          }, appRef.current);

          return () => ctx.revert();
        }
      } catch (error) {
        console.log('GSAP animation error:', error);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App" ref={appRef}>
      <div className="parallax-bg"></div>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
