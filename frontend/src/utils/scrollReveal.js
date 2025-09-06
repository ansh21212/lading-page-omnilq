// Global Scroll Reveal Utility
export const initScrollReveal = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // Add stagger delay for children elements
        const children = entry.target.querySelectorAll('.stagger-child');
        children.forEach((child, index) => {
          setTimeout(() => {
            child.classList.add('revealed');
          }, index * 100);
        });
      }
    });
  }, observerOptions);

  // Observe all scroll reveal elements
  const scrollElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .feature-card');
  scrollElements.forEach(el => observer.observe(el));

  return observer;
};

// Add scroll reveal classes to elements
export const addScrollReveal = (element, type = 'up', delay = 0) => {
  const className = type === 'up' ? 'scroll-reveal' :
                   type === 'left' ? 'scroll-reveal-left' :
                   type === 'right' ? 'scroll-reveal-right' :
                   type === 'scale' ? 'scroll-reveal-scale' : 'scroll-reveal';
  
  element.classList.add(className);
  if (delay > 0) {
    element.classList.add(`delay-${delay}`);
  }
};