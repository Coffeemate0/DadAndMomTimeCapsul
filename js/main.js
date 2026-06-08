// ============================================================
//  TIME CAPSULE — main.js
// ============================================================

// ── START DATE (change if needed) ──
const START_DATE = new Date('2026-01-16T00:00:00');

// ── COUNTER ──
function updateCounter() {
  const now   = new Date();
  const diff  = now - START_DATE;
  if (diff < 0) return;

  const totalSec = Math.floor(diff / 1000);
  const sec      = totalSec % 60;
  const min      = Math.floor(totalSec / 60) % 60;
  const hrs      = Math.floor(totalSec / 3600) % 24;
  const days     = Math.floor(totalSec / 86400);

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  };
  set('days',    days);
  set('hours',   hrs);
  set('minutes', min);
  set('seconds', sec);

  // stat cards
  const sd = document.getElementById('stat-days');
  if (sd) sd.textContent = days;
}

if (document.getElementById('days')) {
  updateCounter();
  setInterval(updateCounter, 1000);
}

// ── FLOATING PETALS ──
(function spawnPetals() {
  const container = document.getElementById('petals');
  if (!container) return;

  const symbols = ['🌸', '✨', '💛', '🌼', '⭐', '💫', '🌷'];
  const count   = window.innerWidth < 600 ? 12 : 22;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left     = Math.random() * 100 + 'vw';
    el.style.animationDuration  = (8 + Math.random() * 14) + 's';
    el.style.animationDelay     = (-Math.random() * 18) + 's';
    el.style.fontSize = (12 + Math.random() * 14) + 'px';
    el.style.opacity  = (.2 + Math.random() * .4).toFixed(2);
    container.appendChild(el);
  }
})();
