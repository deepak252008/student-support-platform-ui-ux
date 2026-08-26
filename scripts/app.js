/**
 * AURA STUDENT SUPPORT PLATFORM - APPLICATION LOGIC (scripts/app.js)
 */

class StudentPlatformApp {
  constructor() {
    this.currentMode = 'prototype'; // 'prototype' or 'case-study'
    this.activePrototypeTab = 'dashboard';
    this.activeCaseStudyPhase = 'phase-1';
    
    // Booking flow state
    this.bookingState = {
      serviceId: 'tutoring',
      subject: '',
      advisor: '',
      slot: '',
      notes: '',
      mode: 'Virtual (Zoom)'
    };

    // Chat state
    this.chatMessages = [
      {
        sender: 'bot',
        text: 'Hello Marcus! 👋 I am your 24/7 Campus Support Assistant. How can I help you today? You can ask about tutoring, emergency grants, mental wellness, or visa forms.',
        time: 'Just now',
        category: 'General Support'
      }
    ];

    this.appointments = [...APP_DATA.initialAppointments];
    this.inquiries = [...APP_DATA.inquiries];

    this.init();
  }

  init() {
    this.renderAppointments();
    this.renderInquiries();
    this.renderKnowledgeBase();
    this.renderPersonas();
    this.renderDesignTokens();
    this.bindDOMEvents();
    this.renderChatMessages();
  }

  // Switch between Interactive Prototype and UX Case Study Hub
  switchMode(mode) {
    this.currentMode = mode;
    
    const protoContainer = document.getElementById('prototype-container');
    const caseStudyContainer = document.getElementById('case-study-container');
    
    document.querySelectorAll('[data-switch-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-switch-mode') === mode);
    });

    if (mode === 'prototype') {
      protoContainer.style.display = 'block';
      caseStudyContainer.style.display = 'none';
      window.a11yEngine?.announce('Switched to Interactive Student Support Portal Prototype');
    } else {
      protoContainer.style.display = 'none';
      caseStudyContainer.style.display = 'block';
      window.a11yEngine?.announce('Switched to UI/UX Design System and Case Study Showcase Hub');
    }
  }

  // Switch internal prototype tabs
  switchTab(tabId) {
    this.activePrototypeTab = tabId;
    document.querySelectorAll('.proto-view-section').forEach(sec => {
      sec.style.display = sec.id === `view-${tabId}` ? 'block' : 'none';
    });

    document.querySelectorAll('.sub-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-proto-tab') === tabId);
    });

    window.a11yEngine?.announce(`Navigated to ${tabId.replace('-', ' ')} tab`);
  }

  // Switch Case Study Phase tabs
  switchCaseStudyPhase(phaseId) {
    this.activeCaseStudyPhase = phaseId;
    document.querySelectorAll('.case-phase-section').forEach(sec => {
      sec.style.display = sec.id === `view-${phaseId}` ? 'block' : 'none';
    });

    document.querySelectorAll('.phase-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-phase-tab') === phaseId);
    });

    window.a11yEngine?.announce(`Showing ${phaseId.replace('-', ' ')} documentation`);
  }

  // Render Dashboard Appointments List
  renderAppointments() {
    const listEl = document.getElementById('dashboard-appointments-list');
    if (!listEl) return;

    if (this.appointments.length === 0) {
      listEl.innerHTML = `<p class="empty-state">No upcoming appointments. Need help? Click "Book Support" above.</p>`;
      return;
    }

    listEl.innerHTML = this.appointments.map(apt => `
      <div class="card card-hoverable" style="margin-bottom: 12px; padding: 16px; border-left: 4px solid var(--primary-500);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <div>
            <span class="badge badge-${apt.statusType}">${apt.status}</span>
            <h4 style="margin: 6px 0 2px 0;">${apt.subject}</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0;">With <strong>${apt.advisor}</strong> (${apt.service})</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="window.app.cancelAppointment('${apt.id}')" aria-label="Cancel appointment for ${apt.subject}">Cancel</button>
        </div>
        <div style="display: flex; gap: 16px; font-size: 0.825rem; color: var(--text-secondary); margin-top: 8px;">
          <span>🗓️ ${apt.dateTime}</span>
          <span>📍 ${apt.mode}</span>
        </div>
      </div>
    `).join('');
  }

  // Render Support Inquiries Timeline
  renderInquiries() {
    const containerEl = document.getElementById('inquiries-list-container');
    if (!containerEl) return;

    containerEl.innerHTML = this.inquiries.map(inq => `
      <div class="card" style="margin-bottom: 20px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <div>
            <span class="badge badge-${inq.statusType}">${inq.status}</span>
            <h3 style="margin-top: 6px; font-size: 1.15rem;">${inq.title}</h3>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Ticket ID: <strong>${inq.id}</strong> • Submitted ${inq.date}</span>
          </div>
          <button class="btn btn-sm btn-primary" onclick="window.app.showToast('Specialist assigned to your ticket has been notified!')">Send Message</button>
        </div>

        <div style="background: var(--bg-subtle); padding: 16px; border-radius: var(--radius-md); margin-bottom: 16px;">
          <h4 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 12px;">Status Progress Tracker</h4>
          <ul class="timeline-list">
            ${inq.steps.map(step => `
              <li class="timeline-item">
                <span class="timeline-dot ${step.done ? 'completed' : ''}"></span>
                <strong style="color: ${step.done ? 'var(--text-primary)' : 'var(--text-muted)'}; font-size: 0.9rem;">${step.label}</strong>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${step.time}</div>
              </li>
            `).join('')}
          </ul>
        </div>

        <div>
          <h4 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 8px;">Advisor Notes & Communication</h4>
          ${inq.messages.map(msg => `
            <div style="background: var(--bg-surface); border: 1px solid var(--border-light); padding: 10px 14px; border-radius: var(--radius-md); margin-bottom: 8px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--primary-600); font-weight: 700;">
                <span>${msg.sender}</span>
                <span>${msg.time}</span>
              </div>
              <p style="margin: 4px 0 0 0; font-size: 0.85rem; color: var(--text-primary);">${msg.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // Render Knowledge Base
  renderKnowledgeBase(filterQuery = '', activeCategory = 'all') {
    const listEl = document.getElementById('knowledge-base-grid');
    if (!listEl) return;

    const filtered = APP_DATA.articles.filter(art => {
      const matchCat = activeCategory === 'all' || art.category.toLowerCase().includes(activeCategory.toLowerCase());
      const matchQuery = art.title.toLowerCase().includes(filterQuery.toLowerCase()) || 
                         art.summary.toLowerCase().includes(filterQuery.toLowerCase()) ||
                         art.tags.some(t => t.toLowerCase().includes(filterQuery.toLowerCase()));
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="empty-state">No matching guides found. Try searching for "anxiety", "grants", or "grading".</p>`;
      return;
    }

    listEl.innerHTML = filtered.map(art => `
      <div class="card card-hoverable">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span class="badge badge-info">${art.category}</span>
          <span style="font-size: 0.75rem; color: var(--text-muted);">${art.readTime}</span>
        </div>
        <h3 style="font-size: 1.1rem; margin-bottom: 8px;">${art.title}</h3>
        <p style="font-size: 0.875rem; margin-bottom: 16px;">${art.summary}</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
          ${art.tags.map(tag => `<span style="font-size: 0.75rem; background: var(--bg-subtle); padding: 2px 8px; border-radius: var(--radius-sm); color: var(--text-secondary);">#${tag}</span>`).join('')}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 12px;">
          <button class="btn btn-sm btn-secondary" onclick="window.a11yEngine.announce('${art.title}. ${art.summary}')">🔊 Read Aloud</button>
          <a href="#article" style="font-weight: 600; font-size: 0.85rem;" onclick="window.app.showToast('Opening full guide: ${art.title}')">Read Full Guide →</a>
        </div>
      </div>
    `).join('');
  }

  // Render UX Personas in Case Study View
  renderPersonas() {
    const container = document.getElementById('personas-display-grid');
    if (!container) return;

    container.innerHTML = APP_DATA.personas.map(p => `
      <div class="persona-card">
        <div class="persona-header">
          <div class="persona-avatar">${p.avatar}</div>
          <div class="persona-info">
            <h3>${p.name}</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;">${p.role}</p>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              ${p.tags.map(t => `<span class="badge badge-info" style="font-size: 0.65rem;">${t}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="persona-quote">${p.quote}</div>
        <div class="empathy-quad">
          <div class="empathy-box">
            <div class="empathy-box-title">Says</div>
            <ul>${p.empathy.says.map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="empathy-box">
            <div class="empathy-box-title">Thinks</div>
            <ul>${p.empathy.thinks.map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="empathy-box">
            <div class="empathy-box-title">Does</div>
            <ul>${p.empathy.does.map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="empathy-box">
            <div class="empathy-box-title">Feels</div>
            <ul>${p.empathy.feels.map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Render Design Tokens in Case Study View
  renderDesignTokens() {
    const tokenGrid = document.getElementById('design-tokens-grid');
    if (!tokenGrid) return;

    tokenGrid.innerHTML = APP_DATA.tokens.map(tok => `
      <div class="token-card">
        <div class="token-swatch" style="background-color: ${tok.hex};">
          <span class="token-swatch-badge">WCAG ${tok.wcag}</span>
        </div>
        <div class="token-details">
          <div class="token-name">${tok.label}</div>
          <div class="token-value">${tok.hex} (${tok.name})</div>
          <div class="token-ratio" style="color: var(--color-success);">Contrast: ${tok.ratio}</div>
        </div>
      </div>
    `).join('');
  }

  // Multi-Step Booking Flow Logic
  openBookingModal(preselectedServiceId = 'tutoring') {
    this.bookingState.serviceId = preselectedServiceId;
    const modal = document.getElementById('booking-modal');
    if (modal) {
      modal.classList.add('active');
      this.goToBookingStep(1);
      window.a11yEngine?.announce('Support Booking Modal Opened. Step 1: Select Service Category.');
    }
  }

  closeActiveModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    window.a11yEngine?.announce('Modal closed');
  }

  goToBookingStep(stepNumber) {
    document.querySelectorAll('.booking-step-pane').forEach(pane => {
      pane.style.display = pane.getAttribute('data-step') === stepNumber.toString() ? 'block' : 'none';
    });

    document.querySelectorAll('.wizard-step').forEach((step, idx) => {
      const num = idx + 1;
      step.classList.toggle('active', num === stepNumber);
      step.classList.toggle('completed', num < stepNumber);
    });

    if (stepNumber === 1) {
      this.renderCategorySelection();
    } else if (stepNumber === 2) {
      this.renderAdvisorAndSlotSelection();
    } else if (stepNumber === 3) {
      this.renderBookingConfirmationSummary();
    }
  }

  renderCategorySelection() {
    const grid = document.getElementById('booking-category-grid');
    if (!grid) return;

    grid.innerHTML = APP_DATA.services.map(svc => `
      <div class="cat-select-card ${svc.id === this.bookingState.serviceId ? 'selected' : ''}" 
           onclick="window.app.selectBookingService('${svc.id}')"
           tabindex="0"
           role="button"
           aria-pressed="${svc.id === this.bookingState.serviceId}">
        <div style="font-size: 2rem; margin-bottom: 6px;">${svc.icon}</div>
        <div style="font-weight: 700; font-size: 0.95rem; margin-bottom: 2px;">${svc.title}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${svc.badge}</div>
      </div>
    `).join('');
  }

  selectBookingService(serviceId) {
    this.bookingState.serviceId = serviceId;
    this.renderCategorySelection();
    const svc = APP_DATA.services.find(s => s.id === serviceId);
    window.a11yEngine?.announce(`Selected service: ${svc?.title}`);
  }

  renderAdvisorAndSlotSelection() {
    const svc = APP_DATA.services.find(s => s.id === this.bookingState.serviceId);
    if (!svc) return;

    const subjectSelect = document.getElementById('booking-subject-select');
    if (subjectSelect) {
      subjectSelect.innerHTML = svc.subjects.map(subj => `<option value="${subj}">${subj}</option>`).join('');
      this.bookingState.subject = svc.subjects[0];
    }

    const slotGrid = document.getElementById('booking-slots-grid');
    if (slotGrid) {
      const allSlots = svc.advisors.flatMap(adv => adv.slots.map(s => ({ advisor: adv.name, slot: s })));
      slotGrid.innerHTML = allSlots.map((item, idx) => `
        <div class="slot-chip ${idx === 0 ? 'selected' : ''}" 
             onclick="window.app.selectSlot('${item.advisor}', '${item.slot}', this)">
          <div style="font-size: 0.8rem; font-weight: 700;">${item.slot}</div>
          <div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 2px;">With ${item.advisor}</div>
        </div>
      `).join('');

      if (allSlots.length > 0) {
        this.bookingState.advisor = allSlots[0].advisor;
        this.bookingState.slot = allSlots[0].slot;
      }
    }
  }

  selectSlot(advisor, slot, el) {
    this.bookingState.advisor = advisor;
    this.bookingState.slot = slot;
    document.querySelectorAll('.slot-chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    window.a11yEngine?.announce(`Selected slot: ${slot} with ${advisor}`);
  }

  renderBookingConfirmationSummary() {
    const summaryBox = document.getElementById('booking-summary-box');
    if (!summaryBox) return;

    const svc = APP_DATA.services.find(s => s.id === this.bookingState.serviceId);
    const subject = document.getElementById('booking-subject-select')?.value || this.bookingState.subject;
    const mode = document.querySelector('input[name="booking-mode"]:checked')?.value || 'Virtual (Zoom)';
    const notes = document.getElementById('booking-notes-input')?.value || 'No special notes provided';

    this.bookingState.subject = subject;
    this.bookingState.mode = mode;
    this.bookingState.notes = notes;

    summaryBox.innerHTML = `
      <div style="background: var(--bg-subtle); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-light);">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <span style="font-size: 2rem;">${svc?.icon}</span>
          <div>
            <h4 style="margin: 0; font-size: 1.1rem;">${svc?.title}</h4>
            <span style="font-size: 0.85rem; color: var(--primary-600); font-weight: 600;">${this.bookingState.subject}</span>
          </div>
        </div>
        <div style="font-size: 0.9rem; line-height: 1.8; color: var(--text-secondary);">
          <div>🗓️ <strong>Time:</strong> ${this.bookingState.slot}</div>
          <div>👤 <strong>Specialist:</strong> ${this.bookingState.advisor}</div>
          <div>📍 <strong>Location / Format:</strong> ${this.bookingState.mode}</div>
          <div>📝 <strong>Student Note:</strong> ${this.bookingState.notes}</div>
        </div>
      </div>
    `;
  }

  finalizeBooking() {
    const newApt = {
      id: `apt-${Date.now()}`,
      service: APP_DATA.services.find(s => s.id === this.bookingState.serviceId)?.title || 'Support',
      subject: this.bookingState.subject,
      advisor: this.bookingState.advisor,
      dateTime: this.bookingState.slot,
      mode: this.bookingState.mode,
      status: 'Confirmed',
      statusType: 'success'
    };

    this.appointments.unshift(newApt);
    this.renderAppointments();
    this.closeActiveModals();

    this.showToast(`🎉 Appointment booked for ${newApt.subject}! Confirmation sent to student email.`);
    window.a11yEngine?.announce(`Appointment confirmed for ${newApt.dateTime}.`);
  }

  cancelAppointment(aptId) {
    this.appointments = this.appointments.filter(a => a.id !== aptId);
    this.renderAppointments();
    this.showToast('Appointment cancelled successfully.');
  }

  // AI Chat Messages & Triage
  renderChatMessages() {
    const container = document.getElementById('chat-messages-container');
    if (!container) return;

    container.innerHTML = this.chatMessages.map(msg => `
      <div class="chat-bubble ${msg.sender}">
        ${msg.category ? `<div style="font-size: 0.7rem; font-weight: 700; color: var(--primary-600); margin-bottom: 2px;">⚡ ${msg.category}</div>` : ''}
        <div>${msg.text}</div>
        <div class="chat-bubble-meta">
          <span>${msg.time}</span>
          ${msg.sender === 'bot' ? `<button onclick="window.a11yEngine.announce('${msg.text.replace(/'/g, "\\'")}')" style="background:none; border:none; color:inherit; cursor:pointer;" title="Read aloud">🔊</button>` : ''}
        </div>
      </div>
    `).join('');

    container.scrollTop = container.scrollHeight;
  }

  sendChatMessage(customText = '') {
    const input = document.getElementById('chat-input-field');
    const text = customText || input?.value.trim();
    if (!text) return;

    if (input && !customText) input.value = '';

    // Add user message
    this.chatMessages.push({
      sender: 'user',
      text: text,
      time: 'Just now'
    });
    this.renderChatMessages();

    // AI Triage Response logic
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = "I've matched your request with our campus resource center. You can book an advisor or review our guides.";
      let category = 'General Advising';

      if (lower.includes('crisis') || lower.includes('panic') || lower.includes('anxiety') || lower.includes('overwhelmed') || lower.includes('suicid')) {
        reply = "🚨 I hear that you are going through a difficult moment. You are not alone. I have alerted our 24/7 Crisis Counselor. You can also press the red Crisis button above to call (988) immediately. Would you like a licensed counselor to connect with you right now?";
        category = 'Crisis & Mental Wellness - URGENT';
      } else if (lower.includes('math') || lower.includes('tutor') || lower.includes('exam') || lower.includes('cs') || lower.includes('calculus')) {
        reply = "Great news! We have peer tutors available for Calculus I and Intro to CS this week. Alex Rivera has open virtual slots Thursday at 8:00 PM.";
        category = 'Academic Tutoring';
      } else if (lower.includes('grant') || lower.includes('money') || lower.includes('rent') || lower.includes('aid') || lower.includes('tuition')) {
        reply = "Emergency micro-grants of up to $750 are currently open for students facing unexpected housing or textbook costs. You can complete the 2-minute grant intake right now.";
        category = 'Financial Aid & Hardship';
      } else if (lower.includes('accommodation') || lower.includes('adhd') || lower.includes('dyslexia') || lower.includes('extra time')) {
        reply = "To receive 1.5x exam time or distraction-reduced testing, submit your medical documentation to Maya Lin in the Access Office. Approval takes 48 hours.";
        category = 'Disability & Accommodations';
      }

      this.chatMessages.push({
        sender: 'bot',
        text: reply,
        time: 'Just now',
        category: category
      });

      this.renderChatMessages();
      window.a11yEngine?.announce(`Assistant reply: ${reply}`);
    }, 600);
  }

  // Toast System
  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `<span>ℹ️</span> <div>${message}</div>`;
    
    const container = document.getElementById('toast-container');
    if (container) {
      container.appendChild(toast);
      setTimeout(() => toast.remove(), 4000);
    }
  }

  // Event Listeners
  bindDOMEvents() {
    // Mode Switcher
    document.querySelectorAll('[data-switch-mode]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const mode = e.currentTarget.getAttribute('data-switch-mode');
        this.switchMode(mode);
      });
    });

    // Prototype Tabs
    document.querySelectorAll('[data-proto-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = e.currentTarget.getAttribute('data-proto-tab');
        this.switchTab(tab);
      });
    });

    // Case Study Phases
    document.querySelectorAll('[data-phase-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const phase = e.currentTarget.getAttribute('data-phase-tab');
        this.switchCaseStudyPhase(phase);
      });
    });

    // Search bar for Knowledge Base
    const searchInput = document.getElementById('kb-search-input');
    searchInput?.addEventListener('input', (e) => {
      this.renderKnowledgeBase(e.target.value);
    });

    // Chat submit
    document.getElementById('chat-send-btn')?.addEventListener('click', () => this.sendChatMessage());
    document.getElementById('chat-input-field')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.sendChatMessage();
    });

    // Chat suggestion chips
    document.querySelectorAll('.suggestion-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const prompt = e.currentTarget.textContent;
        this.sendChatMessage(prompt);
      });
    });

    // Ticket form submit
    document.getElementById('new-ticket-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('ticket-title-input')?.value;
      const cat = document.getElementById('ticket-category-select')?.value;
      
      const newInq = {
        id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
        category: cat,
        title: title,
        date: 'Today',
        status: 'Submitted',
        statusType: 'info',
        steps: [
          { label: 'Submitted', done: true, time: 'Just now' },
          { label: 'Document Verified', done: false, time: 'Pending' },
          { label: 'Specialist Assigned', done: false, time: 'Pending' },
          { label: 'Final Resolution', done: false, time: 'Estimated 2 Days' }
        ],
        messages: [
          { sender: 'Marcus Chen', text: title, time: 'Just now' }
        ]
      };

      this.inquiries.unshift(newInq);
      this.renderInquiries();
      this.showToast(`Ticket ${newInq.id} created successfully!`);
      e.target.reset();
      this.switchTab('tickets');
    });
  }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  window.app = new StudentPlatformApp();
});
