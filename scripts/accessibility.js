/**
 * AURA ACCESSIBILITY ENGINE (scripts/accessibility.js)
 * Implements WCAG 2.1 AA/AAA accessibility features:
 * - Dynamic font scaling
 * - High-contrast & theme management
 * - Dyslexia-friendly typography toggle
 * - Screen reader live announcer & Web Speech synthesis
 * - Accessible keyboard shortcuts
 */

class AccessibilityEngine {
  constructor() {
    this.currentScale = 100;
    this.currentTheme = 'indigo';
    this.isDyslexic = false;
    this.speechEnabled = false;
    this.synth = window.speechSynthesis || null;

    this.init();
  }

  init() {
    this.createLiveRegion();
    this.bindEvents();
    this.loadPreferences();
  }

  // Create ARIA Live Region for screen readers
  createLiveRegion() {
    if (!document.getElementById('a11y-live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'a11y-live-region';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }
  }

  // Announce text to screen readers and optional Web Speech
  announce(text, priority = 'polite') {
    const liveRegion = document.getElementById('a11y-live-region');
    if (liveRegion) {
      liveRegion.setAttribute('aria-live', priority);
      liveRegion.textContent = '';
      setTimeout(() => {
        liveRegion.textContent = text;
      }, 50);
    }

    if (this.speechEnabled && this.synth) {
      this.synth.cancel(); // Stop any currently playing audio
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      this.synth.speak(utterance);
    }
  }

  // Font Scaling (90% to 140%)
  setFontScale(percentage) {
    this.currentScale = Math.max(90, Math.min(140, percentage));
    document.documentElement.style.setProperty('--font-scale', `${this.currentScale}%`);
    this.announce(`Font size set to ${this.currentScale} percent`);
    this.savePreferences();

    const scaleDisplay = document.getElementById('font-scale-display');
    if (scaleDisplay) scaleDisplay.textContent = `${this.currentScale}%`;
  }

  increaseFont() {
    this.setFontScale(this.currentScale + 10);
  }

  decreaseFont() {
    this.setFontScale(this.currentScale - 10);
  }

  resetFont() {
    this.setFontScale(100);
  }

  // Theme Management
  setTheme(themeName) {
    this.currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);
    
    // Update theme button active states
    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === themeName);
    });

    this.announce(`Theme changed to ${themeName.replace('-', ' ')} mode`);
    this.savePreferences();
  }

  // Dyslexia Typography Toggle
  toggleDyslexicFont() {
    this.isDyslexic = !this.isDyslexic;
    document.body.classList.toggle('font-dyslexic', this.isDyslexic);
    
    const dyslexicBtn = document.getElementById('toggle-dyslexic-btn');
    if (dyslexicBtn) {
      dyslexicBtn.classList.toggle('active', this.isDyslexic);
      dyslexicBtn.setAttribute('aria-pressed', this.isDyslexic.toString());
    }

    this.announce(this.isDyslexic ? 'OpenDyslexic typography mode enabled' : 'Standard typography mode restored');
    this.savePreferences();
  }

  // Speech Toggle
  toggleSpeechAnnouncer() {
    this.speechEnabled = !this.speechEnabled;
    const speechBtn = document.getElementById('toggle-speech-btn');
    if (speechBtn) {
      speechBtn.classList.toggle('active', this.speechEnabled);
      speechBtn.setAttribute('aria-pressed', this.speechEnabled.toString());
    }
    this.announce(this.speechEnabled ? 'Voice read-aloud enabled' : 'Voice read-aloud disabled');
  }

  // Bind Event Listeners
  bindEvents() {
    // Font controls
    document.getElementById('font-increase-btn')?.addEventListener('click', () => this.increaseFont());
    document.getElementById('font-decrease-btn')?.addEventListener('click', () => this.decreaseFont());
    document.getElementById('font-reset-btn')?.addEventListener('click', () => this.resetFont());

    // Theme buttons
    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const theme = e.currentTarget.getAttribute('data-set-theme');
        this.setTheme(theme);
      });
    });

    // Dyslexic toggle
    document.getElementById('toggle-dyslexic-btn')?.addEventListener('click', () => this.toggleDyslexicFont());
    
    // Voice read-aloud toggle
    document.getElementById('toggle-speech-btn')?.addEventListener('click', () => this.toggleSpeechAnnouncer());

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      // Ignore if user is currently typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName) && e.key !== 'Escape') return;

      // Alt + A: Toggle / Focus Accessibility Bar
      if (e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        const a11yBar = document.getElementById('accessibility-bar');
        if (a11yBar) {
          const isHidden = a11yBar.style.display === 'none';
          a11yBar.style.display = isHidden ? 'block' : 'none';
          this.announce(isHidden ? 'Accessibility toolbar expanded' : 'Accessibility toolbar collapsed');
        }
      }

      // Alt + B: Quick Book Modal
      if (e.altKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        window.app?.openBookingModal();
      }

      // Alt + C: Open AI Chat
      if (e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        window.app?.switchTab('chat');
      }

      // Alt + K: Show Keyboard Shortcuts Dialog
      if (e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.app?.openShortcutsModal();
      }

      // Escape: Close active modals
      if (e.key === 'Escape') {
        window.app?.closeActiveModals();
      }
    });
  }

  savePreferences() {
    try {
      localStorage.setItem('aura_a11y_pref', JSON.stringify({
        scale: this.currentScale,
        theme: this.currentTheme,
        dyslexic: this.isDyslexic
      }));
    } catch (e) {
      // Fallback if localStorage is disabled
    }
  }

  loadPreferences() {
    try {
      const saved = localStorage.getItem('aura_a11y_pref');
      if (saved) {
        const pref = JSON.parse(saved);
        if (pref.scale) this.setFontScale(pref.scale);
        if (pref.theme) this.setTheme(pref.theme);
        if (pref.dyslexic) this.toggleDyslexicFont();
      }
    } catch (e) {
      // Ignored
    }
  }
}

// Instantiate global accessibility controller
window.a11yEngine = new AccessibilityEngine();
