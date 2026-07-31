export interface HealthTopic {
  id: string
  title: string
  description: string
  icon: string
  color: string
  sections: TopicSection[]
  keyTakeaways: string[]
  disclaimer?: string
}

export interface TopicSection {
  heading: string
  content: string
  bullets?: string[]
}

export interface FAQItem {
  question: string
  answer: string
}

export interface FutureFeature {
  title: string
  icon: string
  description: string
  badge: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'crystal'
  text: string
  timestamp: Date
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}