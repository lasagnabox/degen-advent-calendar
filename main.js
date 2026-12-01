import './style.css';
import { games } from './games.js';

const OPENED_DOORS_KEY = 'degen-advent-opened-doors';

// Christmas effects
function initChristmasEffects() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!prefersReducedMotion) {
    initSnowfall();
    initChristmasLights();
  }
}

function initSnowfall() {
  const canvas = document.getElementById('snowfall-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const snowflakeCount = window.innerWidth < 640 ? 50 : 100;
  const snowflakes = [];
  
  for (let i = 0; i < snowflakeCount; i++) {
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      speed: Math.random() * 1 + 0.5,
      wind: Math.random() * 0.5 - 0.25
    });
  }
  
  function animateSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    
    snowflakes.forEach(flake => {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fill();
      
      flake.y += flake.speed;
      flake.x += flake.wind;
      
      if (flake.y > canvas.height) {
        flake.y = -10;
        flake.x = Math.random() * canvas.width;
      }
      
      if (flake.x > canvas.width) flake.x = 0;
      if (flake.x < 0) flake.x = canvas.width;
    });
    
    requestAnimationFrame(animateSnow);
  }
  
  animateSnow();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

function initChristmasLights() {
  const canvas = document.getElementById('christmas-lights');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = 60;
  
  const lightCount = Math.floor(window.innerWidth / 50);
  const lights = [];
  const colors = ['#d42426', '#165b33', '#ffd700', '#00ffff', '#ff00ff'];
  
  for (let i = 0; i < lightCount; i++) {
    lights.push({
      x: (i * window.innerWidth) / lightCount + 25,
      y: 35,
      color: colors[i % colors.length],
      brightness: Math.random()
    });
  }
  
  function animateLights() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw wire at the top
    ctx.strokeStyle = 'rgba(100, 100, 100, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 15);
    for (let i = 0; i < lightCount; i++) {
      const x = (i * window.innerWidth) / lightCount + 25;
      const y = 15 + Math.sin(i * 0.5) * 8;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Draw lights
    lights.forEach((light, i) => {
      light.brightness += (Math.random() - 0.5) * 0.1;
      light.brightness = Math.max(0.3, Math.min(1, light.brightness));
      
      const alpha = light.brightness;
      ctx.shadowBlur = 20 * alpha;
      ctx.shadowColor = light.color;
      ctx.fillStyle = light.color;
      ctx.globalAlpha = alpha;
      
      // Position lights hanging from wire
      const wireX = (i * window.innerWidth) / lightCount + 25;
      const wireY = 15 + Math.sin(i * 0.5) * 8;
      
      ctx.beginPath();
      ctx.arc(wireX, wireY + 15, 8, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    });
    
    requestAnimationFrame(animateLights);
  }
  
  animateLights();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
  });
}

class AdventCalendar {
  constructor() {
    this.openedDoors = this.loadOpenedDoors();
    this.modal = document.getElementById('modal');
    this.init();
  }

  init() {
    this.renderCalendar();
    this.setupEventListeners();
  }

  loadOpenedDoors() {
    try {
      const stored = localStorage.getItem(OPENED_DOORS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  saveOpenedDoors() {
    try {
      localStorage.setItem(OPENED_DOORS_KEY, JSON.stringify(this.openedDoors));
    } catch (e) {
      console.error('Failed to save opened doors:', e);
    }
  }

  renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    games.forEach(game => {
      const isOpened = this.openedDoors.includes(game.day);
      const door = this.createDoorElement(game, isOpened);
      grid.appendChild(door);
    });
  }

  createDoorElement(game, isOpened) {
    const door = document.createElement('div');
    door.className = `door ${isOpened ? 'opened' : ''}`;
    door.dataset.day = game.day;
    door.setAttribute('role', 'button');
    door.setAttribute('tabindex', '0');
    door.setAttribute('aria-label', `Day ${game.day}${isOpened ? ' - Already opened' : ''}`);

    const headerUrl = game.headerUrl || `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appId}/header.jpg`;

    door.innerHTML = `
      <div class="door-inner">
        <div class="door-front">
          <span class="door-number">${game.day}</span>
        </div>
        <div class="door-back">
          <div class="door-back-content">
            <img src="${headerUrl}" alt="${game.name}" loading="lazy" />
            <span>${game.name}</span>
          </div>
        </div>
      </div>
    `;

    if (!isOpened) {
      door.addEventListener('click', () => this.openDoor(game, door));
      door.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.openDoor(game, door);
        }
      });
    }

    return door;
  }

  openDoor(game, doorElement) {
    if (this.openedDoors.includes(game.day)) return;

    doorElement.classList.add('opening');
    
    setTimeout(() => {
      doorElement.classList.remove('opening');
      doorElement.classList.add('opened');
      this.openedDoors.push(game.day);
      this.saveOpenedDoors();
    }, 800);

    setTimeout(() => {
      this.showModal(game);
    }, 400);
  }

  showModal(game) {
    const headerUrl = game.headerUrl || `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appId}/header.jpg`;
    const storeUrl = `https://store.steampowered.com/app/${game.appId}/`;

    this.modal.querySelector('.game-header').src = headerUrl;
    this.modal.querySelector('.game-header').alt = game.name;
    this.modal.querySelector('.game-title').textContent = game.name;
    
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const redirectTimer = setTimeout(() => {
      window.location.href = storeUrl;
    }, 2000);

    const goNowBtn = this.modal.querySelector('.go-now-btn');
    const newGoHandler = () => {
      clearTimeout(redirectTimer);
      window.location.href = storeUrl;
    };
    goNowBtn.replaceWith(goNowBtn.cloneNode(true));
    this.modal.querySelector('.go-now-btn').addEventListener('click', newGoHandler);

    const closeHandler = () => {
      clearTimeout(redirectTimer);
      this.closeModal();
    };

    const closeBtn = this.modal.querySelector('.modal-close');
    closeBtn.replaceWith(closeBtn.cloneNode(true));
    this.modal.querySelector('.modal-close').addEventListener('click', closeHandler);

    const backdropHandler = (e) => {
      if (e.target === this.modal) {
        clearTimeout(redirectTimer);
        this.closeModal();
        this.modal.removeEventListener('click', backdropHandler);
      }
    };
    this.modal.addEventListener('click', backdropHandler);
  }

  closeModal() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  resetAll() {
    if (confirm('Reset all opened doors? This will close all doors.')) {
      this.openedDoors = [];
      this.saveOpenedDoors();
      this.renderCalendar();
    }
  }

  setupEventListeners() {
    const resetBtn = document.getElementById('reset-btn');
    resetBtn.addEventListener('click', () => this.resetAll());
  }
}

function setupAgeGate() {
  const ageGate = document.getElementById('age-gate');
  const app = document.getElementById('app');
  const ageConfirm = document.getElementById('age-confirm');
  const ageDecline = document.getElementById('age-decline');

  const AGE_VERIFIED_KEY = 'degen-advent-age-verified';

  if (localStorage.getItem(AGE_VERIFIED_KEY) === 'true') {
    ageGate.style.display = 'none';
    app.style.display = 'block';
    new AdventCalendar();
    return;
  }

  ageConfirm.addEventListener('click', () => {
    localStorage.setItem(AGE_VERIFIED_KEY, 'true');
    ageGate.style.display = 'none';
    app.style.display = 'block';
    new AdventCalendar();
  });

  ageDecline.addEventListener('click', () => {
    window.location.href = 'https://www.google.com';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initChristmasEffects();
  setupAgeGate();
});
