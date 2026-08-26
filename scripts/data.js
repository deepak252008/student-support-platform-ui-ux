/**
 * AURA DESIGN SYSTEM & STUDENT SUPPORT PLATFORM DATA
 */

const APP_DATA = {
  // Services Data
  services: [
    {
      id: 'tutoring',
      title: 'Academic Tutoring',
      icon: '📚',
      badge: 'Free Peer & Faculty',
      color: '#4F46E5',
      description: '1-on-1 tutoring in STEM, Humanities, Writing, and Exam Preparation.',
      subjects: ['Calculus I & II', 'Intro to Computer Science (Python)', 'Academic Writing & Research', 'Organic Chemistry', 'Microeconomics'],
      advisors: [
        { name: 'Dr. Sarah Jenkins', role: 'Faculty STEM Lead', slots: ['Tomorrow 10:00 AM', 'Tomorrow 2:00 PM', 'Thursday 8:00 PM'] },
        { name: 'Alex Rivera', role: 'Peer Tutor (Junior CS)', slots: ['Today 4:00 PM', 'Wednesday 6:00 PM', 'Thursday 8:00 PM'] }
      ]
    },
    {
      id: 'mental-health',
      title: 'Mental Health & Wellness',
      icon: '🧠',
      badge: 'Confidential 24/7',
      color: '#0D9488',
      description: 'Licensed counselors, mindfulness coaching, and acute stress support.',
      subjects: ['Individual Counseling', 'Stress & Burnout Workshop', 'Crisis De-escalation', 'ADHD & Executive Functioning'],
      advisors: [
        { name: 'Elena Rostova, LMHC', role: 'Licensed Counselor', slots: ['Today 3:30 PM (Urgent)', 'Tomorrow 11:00 AM', 'Friday 1:00 PM'] },
        { name: 'Dr. Marcus Vance', role: 'Wellness Specialist', slots: ['Wednesday 10:00 AM', 'Thursday 3:00 PM'] }
      ]
    },
    {
      id: 'financial-aid',
      title: 'Financial Aid & Grants',
      icon: '💰',
      badge: 'Urgent Grants Open',
      color: '#0284C7',
      description: 'Emergency tuition relief, scholarship navigation, and budget planning.',
      subjects: ['Emergency Hardship Grant', 'FAFSA & Scholarship Review', 'Work-Study Allocation', 'Tuition Payment Plans'],
      advisors: [
        { name: 'Patricia Gomez', role: 'Senior Aid Officer', slots: ['Tomorrow 9:30 AM', 'Tomorrow 1:30 PM', 'Friday 10:00 AM'] }
      ]
    },
    {
      id: 'career',
      title: 'Career & Internship Advisory',
      icon: '🚀',
      badge: 'Resume Reviews',
      color: '#8B5CF6',
      description: 'Resume polishing, mock interviews, and alumni networking connections.',
      subjects: ['Resume & Cover Letter Polish', 'Technical Mock Interview', 'Co-op & Visa Advising', 'Graduate School Prep'],
      advisors: [
        { name: 'David Kim', role: 'Tech & Engineering Career Lead', slots: ['Thursday 11:00 AM', 'Thursday 4:00 PM'] }
      ]
    },
    {
      id: 'accessibility',
      title: 'Disability & Accommodations',
      icon: '♿',
      badge: 'Confidential Support',
      color: '#D97706',
      description: 'Exam accommodations, note-taking, assistive technology, and campus accessibility.',
      subjects: ['Exam Extra Time / Quiet Room', 'Screen Reader & Audio Tech', 'Classroom Physical Access', 'Dietary Accommodations'],
      advisors: [
        { name: 'Maya Lin', role: 'Access Specialist', slots: ['Today 5:00 PM', 'Tomorrow 1:00 PM'] }
      ]
    }
  ],

  // Initial Upcoming Appointments for Student (Marcus)
  initialAppointments: [
    {
      id: 'apt-1',
      service: 'Academic Tutoring',
      subject: 'Calculus I - Midterm Prep',
      advisor: 'Alex Rivera',
      dateTime: 'Thursday, Oct 24 • 8:00 PM',
      mode: 'Virtual (Zoom)',
      status: 'Confirmed',
      statusType: 'success'
    },
    {
      id: 'apt-2',
      service: 'Financial Aid Advisory',
      subject: 'Emergency Micro-Grant Review',
      advisor: 'Patricia Gomez',
      dateTime: 'Monday, Oct 28 • 10:00 AM',
      mode: 'Advising Hall Room 204',
      status: 'In Review',
      statusType: 'warning'
    }
  ],

  // Active Support Inquiries & Tickets
  inquiries: [
    {
      id: 'TCK-8921',
      category: 'Disability Accommodations',
      title: 'Request for 1.5x Time on Midterm Exams',
      date: 'Oct 22, 2026',
      status: 'Specialist Assigned',
      statusType: 'info',
      steps: [
        { label: 'Submitted', done: true, time: 'Oct 22, 9:15 AM' },
        { label: 'Document Verified', done: true, time: 'Oct 22, 1:40 PM' },
        { label: 'Specialist Assigned (Maya Lin)', done: true, time: 'Oct 23, 10:00 AM' },
        { label: 'Final Approval', done: false, time: 'Estimated: Oct 25' }
      ],
      messages: [
        { sender: 'Marcus Chen (Student)', text: 'I submitted the signed diagnosis letter from Dr. Hall.', time: 'Oct 22, 9:16 AM' },
        { sender: 'Maya Lin (Access Specialist)', text: 'Thanks Marcus! I reviewed the documentation. We will confirm your accommodation letters with your professors by tomorrow.', time: 'Oct 23, 10:05 AM' }
      ]
    },
    {
      id: 'TCK-8742',
      category: 'Financial Aid',
      title: 'Housing Security Micro-Grant Appeal',
      date: 'Oct 18, 2026',
      status: 'Approved & Disbursed',
      statusType: 'success',
      steps: [
        { label: 'Submitted', done: true, time: 'Oct 18' },
        { label: 'Financial Review', done: true, time: 'Oct 19' },
        { label: 'Dean Committee Approval', done: true, time: 'Oct 20' },
        { label: 'Direct Deposit Disbursed ($750)', done: true, time: 'Oct 21' }
      ],
      messages: [
        { sender: 'Patricia Gomez', text: 'Grant funds have been transferred to your direct deposit account on file.', time: 'Oct 21, 2:30 PM' }
      ]
    }
  ],

  // Knowledge Base Articles
  articles: [
    {
      id: 'art-1',
      category: 'Academic',
      title: 'How to Request an Incomplete Grade or Drop Past Deadline',
      readTime: '3 min read',
      summary: 'Step-by-step guidance on petitioning your academic dean for medical or emergency course extensions without GPA penalty.',
      audioUrl: '#',
      tags: ['Grading', 'Extenuating Circumstances', 'Petition']
    },
    {
      id: 'art-2',
      category: 'Mental Health',
      title: '5 Fast Grounding Techniques for Sensory Overload & Panic',
      readTime: '2 min read',
      summary: 'Physical and cognitive grounding exercises (5-4-3-2-1 method, box breathing) verified by campus counselors.',
      audioUrl: '#',
      tags: ['Wellness', 'Anxiety Relief', 'Self-Care']
    },
    {
      id: 'art-3',
      category: 'Financial',
      title: 'Emergency Book & Technology Voucher Application',
      readTime: '4 min read',
      summary: 'Need a laptop repair or course textbook? Access the $300 bookstore voucher program within 24 hours.',
      audioUrl: '#',
      tags: ['Textbooks', 'Hardware Loan', 'Grants']
    },
    {
      id: 'art-4',
      category: 'Disability',
      title: 'Step-by-Step Guide to Receiving Exam Accommodations',
      readTime: '5 min read',
      summary: 'Learn how to upload medical documentation, receive your accommodation letter, and notify professors confidentially.',
      audioUrl: '#',
      tags: ['Accommodations', 'Quiet Room', 'ADHD']
    }
  ],

  // UX Personas
  personas: [
    {
      id: 'marcus',
      name: 'Marcus Chen',
      role: 'Sophomore, Computer Science',
      avatar: '👨‍💻',
      tags: ['First-Gen Student', 'Part-Time Worker', 'Commuter'],
      quote: '"I just need to know within 30 seconds if a tutor is free at 8 PM after my work shift without navigating 15 confusing web pages."',
      empathy: {
        says: ['"Why are all advising hours during my shift?"', '"I hope I don\'t lose my financial aid."'],
        thinks: ['"Am I falling behind everyone else?"', '"Where do I get fast help?"'],
        does: ['Checks portal on mobile phone on the bus.', 'Avoids asking questions out of shame.'],
        feels: ['Time-crunched', 'Stressed about bills', 'Relieved when booking is instant']
      }
    },
    {
      id: 'amara',
      name: 'Amara Patel',
      role: 'Senior, Psychology',
      avatar: '🧠',
      tags: ['Neurodivergent (ADHD/Dyslexia)', 'Accessibility Advocate'],
      quote: '"When I am experiencing sensory overload, visually cluttered portals with low contrast make me give up on getting the accommodations I need."',
      empathy: {
        says: ['"Give me plain language, not bureaucratic jargon."', '"Let me change the font and contrast."'],
        thinks: ['"Why is accessibility always an afterthought?"', '"I need clear visual checklists."'],
        does: ['Uses screen readers and high contrast.', 'Abandons confusing multi-page forms.'],
        feels: ['Sensory fatigue', 'Empowered by accessible UI', 'Valued when inclusion is native']
      }
    },
    {
      id: 'tariq',
      name: 'Tariq Al-Mansoor',
      role: 'Master\'s Candidate, Data Analytics',
      avatar: '🌍',
      tags: ['International Student', 'Non-Native English', 'Timezone Offset'],
      quote: '"If I have an urgent visa or tuition question from 9 time zones away, I shouldn\'t have to wait 4 days for an email reply."',
      empathy: {
        says: ['"What does \'bursar hold\' mean?"', '"Can someone triage my question right now?"'],
        thinks: ['"Will this affect my legal student status?"', '"I need 24/7 self-service support."'],
        does: ['Translates complex terms.', 'Searches for instant chat assistance.'],
        feels: ['Isolated by distance', 'Anxious about deadlines', 'Relieved by AI Triage']
      }
    }
  ],

  // Design Tokens for Visualizer
  tokens: [
    { name: '--color-primary-600', hex: '#4338CA', label: 'Primary Brand Indigo', ratio: '8.4:1', wcag: 'AAA' },
    { name: '--color-teal-600', hex: '#0D9488', label: 'Mental Wellness Teal', ratio: '7.9:1', wcag: 'AAA' },
    { name: '--color-crisis', hex: '#E11D48', label: 'Crisis & Emergency Rose', ratio: '8.4:1', wcag: 'AAA' },
    { name: '--color-warning', hex: '#F59E0B', label: 'Action Needed Amber', ratio: '6.2:1', wcag: 'AA' },
    { name: '--color-success', hex: '#10B981', label: 'Confirmed Emerald', ratio: '5.8:1', wcag: 'AA' },
    { name: '--color-hc-accent', hex: '#FACC15', label: 'High-Contrast Gold', ratio: '16.5:1', wcag: 'AAA' }
  ]
};
