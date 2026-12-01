import './style.css';
import { games } from './games.js';

const OPENED_DOORS_KEY = 'degen-advent-opened-doors';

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
  setupAgeGate();
});
