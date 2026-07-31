import type { HealthTopic, FAQItem, FutureFeature } from './types'

export const BRAND_NAME = 'GirlsLetsTalkHealth'
export const TAGLINE = 'Your Body. Your Health. Your Voice.'
export const HERO_SUBTITLE = 'Evidence-based health information, compassionate guidance, and a safe space for women to learn, ask, and grow.'
export const WAITLIST_EMAIL = 'glthealth2026@gmail.com'
export const LOGO_URL = 'https://pub-72b3e8e5b0b74c0cb078a0c9f0dfaad5.r2.dev/GLTH%20LOGO%20LIGHT.png'
export const VOICEFLOW_CHAT_URL =
'https://creator.voiceflow.com/share/6a61b862dbde73d07f28abae/environment/main/draft'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Health Resources', href: '#topics' },
  { label: 'Crystal AI', href: '#crystal' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export const FEATURES = [
  {
    title: 'Trusted Health Topics',
    desc: 'Medically reviewed content covering reproductive health, mental wellness, nutrition, and more.',
    icon: 'BookHeart',
    color: 'teal',
  },
  {
    title: 'Crystal AI Companion',
    desc: 'Your private, judgment-free AI assistant available 24/7 to answer your health questions.',
    icon: 'BotMessageSquare',
    color: 'coral',
  },
  {
    title: 'Safe & Private',
    desc: 'Your conversations are encrypted and anonymous. We never share your personal data.',
    icon: 'ShieldCheck',
    color: 'navy',
  },
  {
    title: 'Community Stories',
    desc: 'Real experiences from women like you. Because you are not alone.',
    icon: 'HeartHandshake',
    color: 'teal',
  },
  {
    title: 'Expert Guidance',
    desc: 'Articles and resources reviewed by healthcare professionals who understand your needs.',
    icon: 'BadgeCheck',
    color: 'coral',
  },
  {
    title: 'Wellness Tools',
    desc: 'Track your cycle, log symptoms, and build healthy habits with our suite of digital tools.',
    icon: 'HeartPulse',
    color: 'navy',
  },
] as const

export const TOPICS: HealthTopic[] = [
  {
    id: 'vaginal-health',
    title: '🌸 Vaginal Health',
    description: 'Learn about vaginal hygiene, infections, discharge, itching, odor, and keeping your intimate health healthy.',
    icon: 'Flower2',
    color: 'from-pink-200 to-rose-100',
    sections: [
      {
        heading: 'What You Should Know',
        content:
          'Your vagina is self-cleaning and normally maintains a healthy balance of bacteria. Understanding normal changes can help you recognize when something may need medical attention.',
        bullets: [
          'Normal vs abnormal vaginal discharge',
          'Yeast infections',
          'Bacterial vaginosis',
          'Personal hygiene tips',
          'When to see a healthcare provider',
        ],
      },
    ],
    keyTakeaways: [
      'Avoid douching.',
      'Wear breathable cotton underwear.',
      'Seek medical care for persistent odor, pain, or unusual discharge.',
    ],
  },

  {
    id: 'menstrual-health',
    title: '💖 Menstrual Health',
    description: 'Understand your menstrual cycle, periods, cramps, irregular periods, PCOS, and menstrual wellbeing.',
    icon: 'HeartPulse',
    color: 'from-rose-200 to-pink-100',
    sections: [
      {
        heading: 'Understanding Your Cycle',
        content:
          'Every woman experiences her menstrual cycle differently. Tracking your cycle helps you understand your body and identify changes early.',
        bullets: [
          'Normal menstrual cycle',
          'Painful periods',
          'Irregular menstruation',
          'Heavy bleeding',
          'PCOS and hormonal imbalance',
        ],
      },
    ],
    keyTakeaways: [
      'Know what is normal for your body.',
      'Track your period monthly.',
      'Persistent severe pain deserves medical attention.',
    ],
  },

  {
    id: 'breast-health',
    title: '🩺 Breast Health',
    description: 'Learn breast awareness, self-examination, common breast conditions, and early detection.',
    icon: 'Heart',
    color: 'from-purple-200 to-pink-100',
    sections: [
      {
        heading: 'Breast Awareness',
        content:
          'Knowing how your breasts normally look and feel helps you notice changes that should be checked by a healthcare professional.',
        bullets: [
          'Monthly breast self-exams',
          'Breast pain',
          'Breast lumps',
          'Nipple discharge',
          'Breast cancer warning signs',
        ],
      },
    ],
    keyTakeaways: [
      'Early detection saves lives.',
      'Report unusual breast changes promptly.',
      'Routine screening is important.',
    ],
  },

  {
    id: 'mental-health',
    title: '🧠 Mental Wellbeing',
    description: 'Support your emotional health, reduce stress, manage anxiety, depression, and build resilience.',
    icon: 'Brain',
    color: 'from-indigo-200 to-purple-100',
    sections: [
      {
        heading: 'Your Mental Health Matters',
        content:
          'Mental wellbeing is an essential part of overall health. You deserve support without shame or judgment.',
        bullets: [
          'Managing stress',
          'Depression',
          'Anxiety',
          'Self-care strategies',
          'When to seek professional help',
        ],
      },
    ],
    keyTakeaways: [
      'It is okay to ask for help.',
      'You are not alone.',
      'Mental health is health.',
    ],
  },

  {
    id: 'relationships',
    title: '❤️ Relationships',
    description: 'Build healthy relationships, understand consent, communication, boundaries, and emotional wellbeing.',
    icon: 'HeartHandshake',
    color: 'from-rose-200 to-red-100',
    sections: [
      {
        heading: 'Healthy Relationships',
        content:
          'Healthy relationships are built on respect, trust, communication, and mutual support.',
        bullets: [
          'Healthy communication',
          'Recognizing abuse',
          'Consent',
          'Breakups',
          'Emotional healing',
        ],
      },
    ],
    keyTakeaways: [
      'Respect yourself first.',
      'Healthy love never requires abuse.',
      'Your voice matters.',
    ],
  },

  {
    id: 'healthcare-referrals',
    title: '📍 Healthcare Referrals',
    description: 'Find trusted healthcare facilities, emergency services, and know when to seek medical care.',
    icon: 'MapPin',
    color: 'from-emerald-200 to-teal-100',
    sections: [
      {
        heading: 'Finding Care',
        content:
          'Knowing where and when to seek healthcare can improve outcomes and reduce complications.',
        bullets: [
          'Emergency warning signs',
          'Primary healthcare centres',
          "Women's health clinics",
          'Specialist referrals',
          'Emergency contacts',
        ],
      },
    ],
    keyTakeaways: [
  "Don't delay emergency care.",
  'Regular checkups improve health.',
  'Professional care complements self-care.',
],
  },
]
export const FAQS: FAQItem[] = [
  {
    question: 'Is GirlsLetsTalkHealth free to use?',
    answer: 'Yes! Our health topics, articles, and community features are completely free. Crystal AI companion is also free during our beta phase. We believe every woman deserves access to quality health information.',
  },
  {
    question: 'Is my data private and secure?',
    answer: 'Absolutely. We use end-to-end encryption for all conversations with Crystal. We never sell your data, and you can delete your information at any time. Your privacy is our foundation.',
  },
  {
    question: 'Can Crystal AI give medical advice?',
    answer: 'Crystal provides evidence-based health information and general guidance, but she is not a replacement for professional medical advice. Always consult a healthcare provider for personal medical concerns. Crystal will never diagnose or prescribe.',
  },
  {
    question: 'What topics does GirlsLetsTalkHealth cover?',
    answer: 'We cover reproductive health, mental wellness, nutrition, sexual health, and more. Our content is reviewed by healthcare professionals and updated regularly to ensure accuracy.',
  },
  {
    question: 'Can I submit a topic request?',
    answer: 'Absolutely! We love hearing from our community. Use the contact form below or email us at hello@girlsletstalkhealth.com with your suggestions.',
  },
]

export const FUTURE_FEATURES: FutureFeature[] = [
  {
    title: 'Symptom Checker',
    icon: 'Activity',
    description: 'Intelligent symptom analysis to help you understand what your body might be telling you.',
    badge: 'Coming Soon',
  },
  {
    title: 'Period Tracker',
    icon: 'Calendar',
    description: 'Track your cycle, predict periods, and understand your reproductive health patterns.',
    badge: 'Coming Soon',
  },
  {
    title: 'Doctor Directory',
    icon: 'Stethoscope',
    description: 'Find trusted, vetted healthcare providers who understand and respect your needs.',
    badge: 'Coming Soon',
  },
  {
    title: 'Appointment Booking',
    icon: 'CalendarCheck',
    description: 'Seamlessly book appointments with healthcare professionals right from the platform.',
    badge: 'Coming Soon',
  },
  {
    title: 'Clinic Finder',
    icon: 'MapPin',
    description: 'Locate women-friendly clinics and health centers near you with verified reviews.',
    badge: 'Coming Soon',
  },
  {
    title: 'Emergency Alerts',
    icon: 'Ambulance',
    description: 'Quick access to emergency contacts, crisis resources, and safety alerts in your area.',
    badge: 'Coming Soon',
  },
]

export const TOPICS_VISIBILITY = {
  title: 'Health Resources',
  subtitle:
    'Explore trusted health information designed to help girls and women make informed decisions about their wellbeing.',
  cta: 'Explore Resources',
} as const

export const FOOTER_LINKS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Health Topics', href: '#topics' },
      { label: 'Crystal AI', href: '#crystal' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Contact Us', href: '#contact' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Crisis Resources', href: '#' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Instagram', href: '#' },
      { label: 'Twitter/X', href: '#' },
      { label: 'Facebook', href: '#' },
      { label: 'LinkedIn', href: '#' },
    ],
  },
] as const