import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Services.css';

const Services = () => {
  const servicesRef = useRef(null);
  const cardsRef = useRef(null);

  const services = [
    {
      icon: "🤖",
      title: "AI Automations",
      description: "Streamline your business processes with intelligent automation solutions that work 24/7.",
      features: ["Process Automation", "Workflow Optimization", "Smart Scheduling", "Data Processing"]
    },
    {
      icon: "🧠",
      title: "AI Agents",
      description: "Deploy intelligent agents that can handle complex tasks and interact with your customers.",
      features: ["Customer Support", "Task Management", "Data Analysis", "Predictive Insights"]
    },
    {
      icon: "💻",
      title: "Website Development",
      description: "Create stunning, high-performance websites with modern technologies and best practices.",
      features: ["Responsive Design", "SEO Optimization", "Performance", "Modern UI/UX"]
    }
  ];

  useEffect(() => {
    try {
      const services = servicesRef.current;
      const cards = cardsRef.current;

      if (!services || !cards) return;

      // Stagger animation for service cards
      gsap.fromTo(cards.children, 
        { 
          opacity: 0, 
          y: 100,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: services,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Hover animations for cards - convert NodeList to Array
      Array.from(cards.children).forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

    } catch (error) {
      console.log('Services animation error:', error);
    }

  }, []);

  return (
    <section id="services" ref={servicesRef} className="services section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle">
            We offer cutting-edge solutions to help your business thrive in the digital age
          </p>
        </div>

        <div ref={cardsRef} className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card card">
              <div className="service-icon">
                <span>{service.icon}</span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="service-feature">
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <div className="cta-content">
            <h3>Ready to Transform Your Business?</h3>
            <p>Let's discuss how our AI solutions can help you achieve your goals</p>
            <a href="#contact" className="btn btn-large">
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
