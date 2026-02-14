// Smooth scrolling and animations
document.addEventListener('DOMContentLoaded', function() {
  // Animate mission counter
  animateCounter();
  
  // Setup intersection observer for scroll animations
  setupScrollAnimations();
  
  // Load space missions data and create chart
  loadSpaceMissionsData();
});

// Counter animation
function animateCounter() {
  const counter = document.getElementById('mission-count');
  const target = 8567; // Total space missions count
  const duration = 3000;
  const increment = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    counter.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

// Intersection Observer for scroll animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe all cards and sections
  document.querySelectorAll('.center-card, .stat-item, .mission-counter').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Load space missions data
function loadSpaceMissionsData() {
  // Since we don't have the actual CSV file, we'll use sample data
  const sampleData = generateSampleData();
  createLaunchChart(sampleData);
}

// Generate sample data for demonstration
function generateSampleData() {
  const years = [];
  const launches = [];
  const startYear = 1957;
  const endYear = 2024;
  
  for (let year = startYear; year <= endYear; year++) {
    years.push(year.toString());
    
    // Simulate realistic launch counts with growth over time
    let baseCount = Math.max(1, Math.floor((year - startYear) * 0.8));
    
    // Add some variation and major space race peaks
    if (year >= 1960 && year <= 1975) {
      baseCount = Math.floor(baseCount * 2.5); // Space race era
    } else if (year >= 2000 && year <= 2010) {
      baseCount = Math.floor(baseCount * 1.8); // Modern era
    } else if (year >= 2010) {
      baseCount = Math.floor(baseCount * 3.2); // Commercial space era
    }
    
    // Add random variation
    baseCount += Math.floor(Math.random() * 20 - 10);
    launches.push(Math.max(1, baseCount));
  }
  
  return { years, launches };
}

// Create enhanced launch chart
function createLaunchChart(data) {
  const trace = {
    x: data.years,
    y: data.launches,
    type: 'scatter',
    mode: 'lines',
    name: 'Space Launches',
    line: {
      color: '#00d4ff',
      width: 3,
      shape: 'spline'
    },
    fill: 'tozeroy',
    fillcolor: 'rgba(0, 212, 255, 0.1)'
  };
  
  const layout = {
    title: {
      text: 'Space Launches Per Year',
      font: {
        family: 'Orbitron, monospace',
        size: 24,
        color: '#ffffff'
      }
    },
    paper_bgcolor: 'rgba(255, 255, 255, 0.02)',
    plot_bgcolor: 'rgba(255, 255, 255, 0.02)',
    font: {
      family: 'Inter, sans-serif',
      color: '#b8c5d6'
    },
    xaxis: {
      title: 'Year',
      gridcolor: 'rgba(255, 255, 255, 0.1)',
      zerolinecolor: 'rgba(255, 255, 255, 0.2)',
      tickfont: { color: '#b8c5d6' }
    },
    yaxis: {
      title: 'Number of Launches',
      gridcolor: 'rgba(255, 255, 255, 0.1)',
      zerolinecolor: 'rgba(255, 255, 255, 0.2)',
      tickfont: { color: '#b8c5d6' }
    },
    margin: {
      t: 60,
      r: 30,
      b: 60,
      l: 80
    },
    hovermode: 'x unified',
    hoverlabel: {
      bgcolor: 'rgba(26, 31, 58, 0.9)',
      bordercolor: '#00d4ff',
      font: {
        color: '#ffffff'
      }
    }
  };
  
  const config = {
    responsive: true,
    displayModeBar: false
  };
  
  Plotly.newPlot('launchChart', [trace], layout, config);
}

// Smooth scroll for navigation (if we add navigation later)
function smoothScrollTo(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Add parallax effect to hero section and background images
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const stars = document.querySelector('.stars');
  const heroContent = document.querySelector('.hero-content');
  const hero = document.querySelector('.hero');
  const spaceCenters = document.querySelector('.space-centers');
  
  if (stars && heroContent) {
    stars.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    heroContent.style.opacity = 1 - scrolled / 600;
  }
  
  // Parallax effect for background images
  if (hero) {
    const heroBg = hero.querySelector('::before');
    if (heroBg) {
      hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
  }
  
  if (spaceCenters) {
    const spaceCentersRect = spaceCenters.getBoundingClientRect();
    const spaceCentersTop = spaceCentersRect.top + window.pageYOffset;
    const relativeScroll = scrolled - spaceCentersTop + window.innerHeight;
    
    if (relativeScroll > 0 && relativeScroll < window.innerHeight * 2) {
      const parallaxOffset = (relativeScroll - window.innerHeight) * 0.3;
      spaceCenters.style.backgroundPositionY = `${parallaxOffset}px`;
    }
  }
});

// Satellite Launch Animation
document.addEventListener('DOMContentLoaded', function() {
  const launchBtn = document.getElementById('launchBtn');
  const rocket = document.getElementById('rocket');
  const exhaust = document.getElementById('exhaust');
  const starsLaunch = document.getElementById('starsLaunch');
  
  if (launchBtn && rocket && exhaust && starsLaunch) {
    // Create stars for launch container
    createLaunchStars();
    
    launchBtn.addEventListener('click', function() {
      if (rocket.classList.contains('launching')) {
        return; // Prevent multiple launches
      }
      
      // Reset rocket position
      rocket.classList.remove('launching');
      exhaust.classList.remove('active');
      
      // Start launch sequence
      setTimeout(() => {
        exhaust.classList.add('active');
        rocket.classList.add('launching');
        
        // Create launch particles
        createLaunchParticles();
        
        // Reset after animation
        setTimeout(() => {
          rocket.classList.remove('launching');
          exhaust.classList.remove('active');
        }, 3000);
      }, 100);
    });
  }
});

// Create stars in launch container
function createLaunchStars() {
  const starsLaunch = document.getElementById('starsLaunch');
  if (!starsLaunch) return;
  
  for (let i = 0; i < 20; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsLaunch.appendChild(star);
  }
}

// Create enhanced launch particle effects
function createLaunchParticles() {
  const rocketContainer = document.querySelector('.rocket-container');
  if (!rocketContainer) return;
  
  // Create multiple particle types for more dramatic effect
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.borderRadius = '50%';
      particle.style.bottom = '30px';
      particle.style.left = '50%';
      particle.style.transform = 'translateX(-50%)';
      particle.style.zIndex = '5';
      particle.style.pointerEvents = 'none';
      
      // Random particle types
      const particleType = Math.random();
      if (particleType < 0.3) {
        // Fire particles
        particle.style.width = Math.random() * 8 + 4 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `radial-gradient(circle, #ffd23f, #ff6b35, transparent)`;
        particle.style.boxShadow = '0 0 10px #ff6b35';
      } else if (particleType < 0.6) {
        // Smoke particles
        particle.style.width = Math.random() * 12 + 6 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `radial-gradient(circle, rgba(255,255,255,0.8), rgba(200,200,200,0.4), transparent)`;
        particle.style.filter = 'blur(2px)';
      } else {
        // Spark particles
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = `hsl(${Math.random() * 60 + 30}, 100%, 70%)`;
        particle.style.boxShadow = '0 0 6px currentColor';
      }
      
      rocketContainer.appendChild(particle);
      
      // Enhanced particle animation
      let particleY = 30;
      let particleX = 50;
      let velocityX = (Math.random() - 0.5) * 6;
      let velocityY = Math.random() * 4 + 1;
      let size = 1;
      let opacity = 1;
      
      const animateParticle = () => {
        particleY += velocityY;
        particleX += velocityX;
        velocityY += 0.15; // stronger gravity
        velocityX *= 0.98; // air resistance
        
        // Fade out and shrink
        opacity = Math.max(0, 1 - particleY / 300);
        size = Math.max(0.3, 1 - particleY / 400);
        
        particle.style.bottom = particleY + 'px';
        particle.style.left = particleX + '%';
        particle.style.opacity = opacity;
        particle.style.transform = `translateX(-50%) scale(${size})`;
        
        if (particleY < 450 && opacity > 0.01) {
          requestAnimationFrame(animateParticle);
        } else {
          particle.remove();
        }
      };
      
      requestAnimationFrame(animateParticle);
    }, i * 50);
  }
  
  // Add explosion effect at launch start
  createLaunchExplosion();
}

// Create launch explosion effect
function createLaunchExplosion() {
  const rocketContainer = document.querySelector('.rocket-container');
  if (!rocketContainer) return;
  
  const explosion = document.createElement('div');
  explosion.style.position = 'absolute';
  explosion.style.bottom = '30px';
  explosion.style.left = '50%';
  explosion.style.transform = 'translateX(-50%)';
  explosion.style.width = '100px';
  explosion.style.height = '100px';
  explosion.style.borderRadius = '50%';
  explosion.style.background = 'radial-gradient(circle, rgba(255,215,0,0.8), rgba(255,107,53,0.6), transparent)';
  explosion.style.zIndex = '6';
  explosion.style.pointerEvents = 'none';
  
  rocketContainer.appendChild(explosion);
  
  // Animate explosion
  let scale = 0;
  let opacity = 1;
  
  const animateExplosion = () => {
    scale += 0.15;
    opacity = Math.max(0, 1 - scale / 3);
    
    explosion.style.transform = `translateX(-50%) scale(${scale})`;
    explosion.style.opacity = opacity;
    
    if (opacity > 0.01) {
      requestAnimationFrame(animateExplosion);
    } else {
      explosion.remove();
    }
  };
  
  requestAnimationFrame(animateExplosion);
}

// Add hover effects for fact cards
document.addEventListener('DOMContentLoaded', function() {
  // Add intersection observer for fact cards animation
  const factObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Observe all fact cards
  document.querySelectorAll('.fact-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    factObserver.observe(card);
  });
});

// Add hover sound effect (optional enhancement)
document.querySelectorAll('.center-card, .stat-item, .fact-card').forEach(element => {
  element.addEventListener('mouseenter', () => {
    // Could add a subtle hover sound here
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});
