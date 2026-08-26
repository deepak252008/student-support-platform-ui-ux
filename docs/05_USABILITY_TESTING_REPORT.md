# Phase 4: Usability Testing & Metrics Report
**Project:** Inclusive Student Support Platform  
**Test Method:** Moderated & Unmoderated Remote Usability Testing with Screen Recording & Think-Aloud Protocol  
**Participants:** N = 16 Students (8 Undergrad, 4 Grad, 4 Students with Disabilities)  

---

## 1. Usability Testing Protocol & Task Scenarios

| Task # | Scenario & Objective | Success Criteria | Max Time Allowed |
| :--- | :--- | :--- | :--- |
| **Task 1** | **Emergency / Crisis Access:** Find immediate crisis counseling hotline and start instant chat. | Locate 24/7 Crisis Helpline within 2 clicks (<10 seconds). | 30 seconds |
| **Task 2** | **Multi-Service Booking:** Schedule an Academic Tutoring session for "Calculus I" for Thursday evening. | Complete all 3 steps of booking modal and reach confirmation screen. | 90 seconds |
| **Task 3** | **Accessibility Customization:** Enable High-Contrast mode and increase font size to 125%. | Activate Accessibility Bar, toggle high contrast and increase font. | 45 seconds |
| **Task 4** | **Inquiry Status Tracking:** Check the status of a pending Financial Aid appeal ticket and read the latest advisor note. | Navigate to Inquiries tab, expand active ticket details. | 60 seconds |

---

## 2. Quantitative Usability Metrics

### System Usability Scale (SUS) Score

```
Legacy Portal SUS Score:     42.5 / 100 (Grade F - "Not Acceptable")
EduSupport Redesign SUS:     89.2 / 100 (Grade A+ - "Best Imaginable / Excellent")
```

```
SUS Score Breakdown:
┌────────────────────────────────────────────────────────┐
│ [■■■■■■■■■■■■■■■■■■░░] 89.2 / 100 (Industry Top 5%)   │
└────────────────────────────────────────────────────────┘
```

### Task Completion Rate & Time on Task Comparison

| Metric | Legacy System | EduSupport Redesign | Improvement |
| :--- | :--- | :--- | :--- |
| **Task 1: Crisis Helpline Access** | 43% Completion (52s avg) | **100% Completion (6.2s avg)** | **+132% Success / 88% Faster** |
| **Task 2: Tutoring Booking** | 56% Completion (164s avg)| **94% Completion (38s avg)** | **+68% Success / 76% Faster** |
| **Task 3: Accessibility Customization**| 0% (Feature non-existent)| **100% Completion (12s avg)**| **100% Accessible** |
| **Task 4: Ticket Status Tracking** | 31% Completion (120s avg)| **100% Completion (18s avg)** | **+222% Success / 85% Faster** |

---

## 3. Qualitative User Feedback & Quotes

> *"I usually get so anxious trying to figure out which office to contact. Being able to click 'Academic Support' and immediately choose my class and pick a slot saved me an hour of stress."*  
> — **Marcus C., Sophomore (First-Gen Student)**

> *"The High Contrast Gold mode and Dyslexia font toggle actually work instantly without breaking any of the cards or buttons. This is the first university tool I've used that feels built for neurodivergent brains."*  
> — **Amara P., Senior (Accessibility advocate)**

> *"The AI chat triage immediately gave me the exact international student visa form I needed instead of burying it in a 50-page PDF handbook."*  
> — **Tariq A., Graduate Student**

---

## 4. Key Usability Iterations (Before vs. After)

### Iteration 1: Calendar Slot Picker Simplification
- **Observation:** In Round 1 testing, users clicked on disabled past calendar dates and wondered why nothing happened.
- **Remediation:** Added distinct disabled styling, explicit "Next Available Slot: Today 2:00 PM" badge, and keyboard left/right arrow date navigation.

### Iteration 2: Accessibility Toolbar Discoverability
- **Observation:** Low-vision users did not immediately see the floating accessibility icon on the bottom right.
- **Remediation:** Relocated accessibility trigger to both the top sticky utility bar ("Accessibility & Display") and added keyboard shortcut `Alt + A` announced on page load.

### Iteration 3: Booking Confirmation Reassurance
- **Observation:** Students worried if their advisor received the appointment.
- **Remediation:** Added immediate Visual Checkmark Animation, "Add to Google/Apple Calendar (.ics)" button, and SMS confirmation receipt option.
