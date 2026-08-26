# Phase 2: Information Architecture & User Flows
**Project:** Inclusive Student Support Platform  
**Deliverables:** Sitemap, Information Hierarchy, User Flow Diagrams, Low-Fidelity Annotations  

---

## 1. Information Architecture (IA) Overview

The Information Architecture is structured using a **Hub-and-Spoke model** with progressive disclosure. The primary goal is reducing cognitive load by organizing services by *student need* rather than bureaucratic university departments.

```
                               ┌────────────────────────┐
                               │   STUDENT DASHBOARD    │
                               │    (Central Hub)       │
                               └───────────┬────────────┘
         ┌───────────────────┬─────────────┼─────────────┬───────────────────┐
         │                   │             │             │                   │
         ▼                   ▼             ▼             ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────┴───────┐ ┌─────────────────┐ ┌─────────────────┐
│ 1. Multi-Service│ │ 2. AI Triage &  │ │ 3. Resource │ │ 4. Inquiries &  │ │ 5. Universal     │
│    Booking Hub  │ │    Live Chat    │ │    Library  │ │    Ticket Status│ │    Access Hub   │
└────────┬────────┘ └────────┬────────┘ └─────┬───────┘ └────────┬────────┘ └────────┬────────┘
         │                   │                │                  │                   │
         ├► Academic Tutoring├► Symptom Triage├► Guides & FAQs   ├► Active Tickets   ├► Contrast Engine
         ├► Mental Wellness  ├► Crisis Assist ├► Exam Prep Docs  ├► Historical Logs  ├► Font Scaler
         ├► Financial Aid    ├► Form Helper   ├► Video & Audio   ├► Message Thread   ├► Dyslexia Mode
         ├► Career Advisory  └► Live Advisor  └► Policy Summaries└► Document Upload └► Audio Announcer
         └► Accommodations      Escalation
```

---

## 2. Interactive Sitemap Structure

```markdown
1. Home / Student Dashboard
   ├── 1.1 Urgent / Crisis 24/7 Helpline Header
   ├── 1.2 Upcoming Bookings & Reminders
   ├── 1.3 Quick Action Cards (Book, Chat, Find Resources, File Inquiry)
   ├── 1.4 Active Support Ticket Pulse
   └── 1.5 Personalized Recommendation Carousel

2. Services & Booking (3-Step Modal/Page)
   ├── 2.1 Service Category Selector (Tutoring, Counseling, Financial, Career, Accessibility)
   ├── 2.2 Advisor / Subject Selection & Real-Time Calendar Slot Picker
   ├── 2.3 Intake Notes, Mode (Virtual Zoom vs In-Person), & Accommodation Needs
   └── 2.4 Confirmation with Instant Calendar Add (.ics) & SMS Reminder

3. AI Triage & Direct Support Assistant
   ├── 3.1 Quick Prompts ("Need emergency grant", "Exam anxiety", "Math 101 tutor")
   ├── 3.2 Automated Smart Triage Classification
   ├── 3.3 Direct Escalation to Human Crisis Counselor / Peer Advisor
   └── 3.4 Chat Transcript Export & Appointment Linker

4. Knowledge Base & Resource Hub
   ├── 4.1 Global Live Search with Fuzzy Matching & Category Filters
   ├── 4.2 Article View with Plain-Language Bullet Summaries
   ├── 4.3 Audio Read-Aloud Player with Adjustable Playback Speed
   └── 4.4 Downloadable Checklists & Forms

5. My Requests & Inquiries Tracking
   ├── 5.1 Real-Time Progress Timeline (Submitted -> Assigned -> In Review -> Resolved)
   ├── 5.2 Direct Communication Thread with Assigned Specialist
   └── 5.3 Secure Document Attachment Uploader

6. Accessibility & Preferences Bar
   ├── 6.1 Color Scheme (Default Indigo, Calm Teal, Midnight Dark, High-Contrast Gold)
   ├── 6.2 Typography & Dyslexia Mode
   ├── 6.3 Font Scaling Slider (100% to 150%)
   └── 6.4 Screen Reader Announcer & Keyboard Shortcut Modal
```

---

## 3. Primary User Journey Flows

### Flow 1: 1-Click Support Booking (Marcus - First-Gen Student)
```
[Trigger: Needs Math Tutoring before Exam]
   │
   ▼
[Step 1: Dashboard] ──Click "Book Support"──► [Step 2: Service Grid]
                                                    │
                                                    ▼
[Step 3: Select "Academic Tutoring"] ──Select "Calculus I"──► [Step 4: Real-time Slot Picker]
                                                                     │
                                                                     ▼
[Step 5: Select "Thursday 8:00 PM (Virtual)"] ──Confirm Details──► [Step 6: Success Modal]
                                                                     │
                                                                     ▼
[Instant Calendar Sync + SMS Reminder Sent + Dashboard Auto-Updates]
```

### Flow 2: 24/7 Crisis & Mental Wellness Triage (Amara - Sensory Overload)
```
[Trigger: Extreme Academic Anxiety / Overload]
   │
   ▼
[Step 1: Click "Urgent Support / Crisis" or AI Chat]
   │
   ▼
[Step 2: AI Triage detects high stress keyword ("Panic", "Can't breathe", "Overwhelmed")]
   │
   ▼
[Step 3: Immediate High-Priority Crisis Banner + 1-Tap Connect to Campus Crisis Counselor (24/7)]
   │
   ▼
[Step 4: Parallel option: Instant Calm Mode UI activation (Reduced visual stimulus, soft colors)]
```

---

## 4. Mobile-First Wireframing Annotations

1. **Sticky Header with Emergency Badge:** Always visible on viewport top; ensures crisis support is never more than 1 tap away.
2. **Bottom Navigation Bar (Mobile) / Persistent Sidebar (Desktop):** Thumb-friendly 56px touch height navigation for core tabs.
3. **Card-Based UI Architecture:** Micro-cards with generous white space, 16px corner radius, and subtle elevation to avoid visual overcrowding.
4. **Accessible Form Layouts:** Single-column layout on mobile to prevent horizontal scanning fatigue.
