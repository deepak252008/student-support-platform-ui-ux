# Phase 1: User Research & Personas Report
**Project:** Inclusive Student Support Platform (EduSupport / CampusAssist)  
**Author:** UI/UX Design Team (Deepak)  
**Standard:** ISO 9241-210 (Human-Centered Design) & WCAG 2.1 Level AA/AAA  

---

## 1. Executive Summary
University and college students face fragmented, siloed campus support services. Academic advising, mental health counseling, financial aid counseling, and accessibility accommodations frequently exist on disparate portals with inconsistent authentication, non-accessible interfaces, and confusing intake workflows.

This research phase investigated the real-world barriers students encounter when seeking academic, emotional, financial, and disability accommodations.

---

## 2. Research Methodology

| Method | Sample Size | Target Audience | Key Objective |
| :--- | :--- | :--- | :--- |
| **Quantitative Survey** | 184 Students | Undergraduate & Graduate across 4 faculties | Measure frequency of support needs, barrier discovery, and portal satisfaction |
| **Semi-Structured Interviews** | 12 Students | 4 First-Gen, 4 Neurodivergent / Disabled, 4 International | Deep dive into emotional triggers, friction points, and stigma around seeking help |
| **Heuristic Evaluation** | 3 Existing Portals | Legacy University Portals | Evaluate against Nielsen’s 10 Usability Heuristics & WCAG 2.1 |
| **Diary Studies (14 Days)** | 6 Students | High-stress exam/grant deadline cohort | Capture real-time emotional states and touchpoints during urgent support requests |

---

## 3. Key Quantitative Insights

```
Student Satisfaction with Existing University Portals:
[■■■■░░░░░░] 38% Overall Satisfaction Rate

Top Friction Points Reported:
1. "Too many confusing departments/links"        - 78% of respondents
2. "Lack of immediate appointment visibility"      - 71% of respondents
3. "Poor mobile experience & non-responsive UI"   - 64% of respondents
4. "Fear of judgment / lack of anonymous triage"  - 52% of respondents
5. "Accessibility barriers (screen reader issues)" - 34% of respondents
```

---

## 4. User Personas

### Persona 1: The First-Generation Juggler
- **Name:** Marcus Chen (He/Him)
- **Age:** 20 | **Year:** Sophomore | **Major:** Computer Science
- **Background:** First in family to attend college; works 25 hours/week part-time.
- **Goals:**
  - Quickly book tutoring sessions around unpredictable work shifts.
  - Understand emergency grant applications without navigating 12-page PDFs.
- **Frustrations:**
  - Office hours clash with work schedule.
  - Existing portal requires logging in through 3 different single sign-on redirects.
- **Quote:** *"I just need to know within 30 seconds if a tutor is free at 8 PM on Thursday."*

---

### Persona 2: The Neurodivergent Scholar
- **Name:** Amara Patel (She/They)
- **Age:** 22 | **Year:** Senior | **Major:** Psychology
- **Background:** Diagnosed with ADHD and Dyslexia; registered with campus disability office.
- **Goals:**
  - Request exam accommodations and note-taking assistance with zero cognitive overload.
  - Access a clear visual timeline of pending accommodation requests.
- **Frustrations:**
  - Overwhelming visual clutter, low contrast text, and wall-of-text instructions.
  - Inability to customize typography or enable high-contrast focus modes.
- **Quote:** *"When I am experiencing sensory overload, busy web pages make me completely abandon my request."*

---

### Persona 3: The International Distance Learner
- **Name:** Tariq Al-Mansoor (He/Him)
- **Age:** 24 | **Year:** Master's Student | **Major:** Data Analytics
- **Background:** Studying in a timezone 9 hours ahead; English is second language.
- **Goals:**
  - Access 24/7 AI-guided triage to find correct forms and visa advisor appointments.
  - Read resources with clear, plain-language summaries and audio playback.
- **Frustrations:**
  - Jargon-heavy terminology ("bursar", "matriculation", "ombudsperson") with no contextual tooltips.
  - Live chat is only staffed during local business hours with no offline ticket routing.
- **Quote:** *"If I have an urgent financial hold on my account, I shouldn't have to wait 3 days for an email reply."*

---

## 5. Empathy Map: Marcus Chen (First-Gen Student)

```
┌───────────────────────────────────────────────┬───────────────────────────────────────────────┐
│                     SAYS                      │                    THINKS                     │
├───────────────────────────────────────────────┼───────────────────────────────────────────────┤
│ • "Why does booking a tutor take 15 clicks?"  │ • "Am I falling behind everyone else?"        │
│ • "I can't afford to take time off work for   │ • "I hope I don't lose my financial aid."     │
│    an in-person advisor drop-in."             │ • "Is there someone who can help me right now?│
├───────────────────────────────────────────────┼───────────────────────────────────────────────┤
│                     DOES                      │                    FEELS                      │
├───────────────────────────────────────────────┼───────────────────────────────────────────────┤
│ • Searches Reddit/Discord for campus tips.    │ • Overwhelmed by academic + job pressures.   │
│ • Attempts portal navigation on mobile phone  │ • Anxious about asking 'stupid questions'.    │
│    during bus commute.                        │ • Relieved when simple 1-click booking works. │
└───────────────────────────────────────────────┴───────────────────────────────────────────────┘
```

---

## 6. As-Is vs. To-Be Journey Map

| Stage | As-Is Legacy Portal Experience | Pain Level | To-Be EduSupport Experience | Delight Factor |
| :--- | :--- | :--- | :--- | :--- |
| **1. Trigger** | Student fails midterm, feels intense stress | High 🔴 | Unified "Help Me Now" dashboard triage | Instant Relief ⭐⭐⭐⭐⭐ |
| **2. Discovery** | Searches 5 departmental websites | High 🔴 | Smart search & personalized recommendations | Seamless ⭐⭐⭐⭐ |
| **3. Intake** | Downloads 4-page PDF and emails advisor | Very High 🔴 | 3-step accessible booking modal with real-time slots | 90% Faster ⭐⭐⭐⭐⭐ |
| **4. Confirmation** | Waits 48 hours for email confirmation | Med 🟡 | Instant SMS/Calendar sync + reminder notifications | Zero Anxiety ⭐⭐⭐⭐⭐ |
| **5. Follow-up** | Zero status tracking; ticket lost in email | High 🔴 | Live inquiry timeline with direct messaging | Total Transparency ⭐⭐⭐⭐⭐ |

---

## 7. Prioritized Pain Point & Feature Opportunity Matrix

```
   HIGH IMPACT ▲
               │   [P0] 1-Click Multi-Service Booking
               │   [P0] Universal Accessibility Engine (WCAG AAA)
               │   [P0] AI Triage & 24/7 Crisis Escalation
               │
               │   [P1] Real-Time Ticket Status Tracker
               │   [P1] Plain-Language Resource Hub with Audio
               │   [P2] Peer Mentorship Matching
               │
               └─────────────────────────────────────────────►
               LOW EFFORT                          HIGH EFFORT
```
