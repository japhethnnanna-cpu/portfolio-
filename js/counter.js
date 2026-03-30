/* ============================================================
   COUNTER APP — counter.js
   A feature-rich counter with step control & history log
   ============================================================ */

(function () {
  'use strict';

  // ── DOM References ──────────────────────────────────────────
  const display    = document.getElementById('counterDisplay');
  const decBtn     = document.getElementById('decrementBtn');
  const incBtn     = document.getElementById('incrementBtn');
  const resetBtn   = document.getElementById('resetBtn');
  const historyEl  = document.getElementById('counterHistory');
  const stepInput  = document.getElementById('stepInput');
  const stepLabel  = document.getElementById('stepLabel');

  if (!display) return; // Guard: counter section not present

  // ── State ────────────────────────────────────────────────────
  let count    = 0;
  let step     = 1;
  let actions  = [];

  // ── Helpers ──────────────────────────────────────────────────
  function updateDisplay() {
    display.textContent = count;

    // Negative styling
    if (count < 0) {
      display.classList.add('negative');
    } else {
      display.classList.remove('negative');
    }

    // Bump animation
    display.classList.remove('bump');
    void display.offsetWidth; // reflow
    display.classList.add('bump');

    // Persist
    try { localStorage.setItem('portfolio_counter', count); } catch (_) {}
  }

  function logAction(text) {
    actions.unshift(text);
    if (actions.length > 3) actions.pop();
    historyEl.textContent = 'Last: ' + actions[0];
  }

  // ── Controls ─────────────────────────────────────────────────
  function increment() {
    count += step;
    logAction(`+${step} → ${count}`);
    updateDisplay();
  }

  function decrement() {
    count -= step;
    logAction(`-${step} → ${count}`);
    updateDisplay();
  }

  function reset() {
    const prev = count;
    count = 0;
    logAction(`reset (was ${prev})`);
    updateDisplay();
  }

  // ── Step slider ──────────────────────────────────────────────
  stepInput.addEventListener('input', () => {
    step = parseInt(stepInput.value, 10);
    stepLabel.textContent = step;
  });

  // ── Button events ────────────────────────────────────────────
  incBtn.addEventListener('click', increment);
  decBtn.addEventListener('click', decrement);
  resetBtn.addEventListener('click', reset);

  // ── Keyboard shortcuts ───────────────────────────────────────
  document.addEventListener('keydown', (e) => {
    // Only respond when counter section is visible
    const section = document.getElementById('counter-app');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;

    if (e.key === 'ArrowUp'   || e.key === '+') { e.preventDefault(); increment(); }
    if (e.key === 'ArrowDown' || e.key === '-') { e.preventDefault(); decrement(); }
    if (e.key === 'r'         || e.key === 'R') { reset(); }
  });

  // ── Restore persisted count ──────────────────────────────────
  try {
    const saved = localStorage.getItem('portfolio_counter');
    if (saved !== null) {
      count = parseInt(saved, 10) || 0;
    }
  } catch (_) {}

  updateDisplay();

})();
