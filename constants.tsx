import { 
  Zap, 
  CreditCard, 
  Infinity, 
  Smartphone, 
  QrCode, 
  ShieldCheck, 
  Headphones,
  LayoutGrid
} from 'lucide-react';
import { Feature, PricingPlan, FAQItem, Testimonial } from './types';

export const EXTERNAL_LINKS = {
  LOGIN: "https://payments.anvinotech.one/auth/index",
  SIGNUP: "https://payments.anvinotech.one/Register",
  DEMO_QR: "https://payments.anvinotech.one/auth/lib/test.php",
  SUPPORT_EMAIL: "support@yamupi.in"
};

export const FEATURES: Feature[] = [
  {
    id: '1',
    title: '0% Transaction Fee',
    description: 'Keep 100% of your earnings. We charge zero commission on your UPI transactions.',
    icon: Zap
  },
  {
    id: '2',
    title: 'Real-time Transactions',
    description: 'Experience lightning-fast settlements directly to your bank account instantly.',
    icon: Infinity
  },
  {
    id: '3',
    title: 'No Amount Limit',
    description: 'Accept payments of any size without restrictions or daily caps.',
    icon: CreditCard
  },
  {
    id: '4',
    title: 'PhonePe & Paytm',
    description: 'Seamless deep integration with India’s most popular payment apps.',
    icon: Smartphone
  },
  {
    id: '5',
    title: 'Dynamic QR Code',
    description: 'Generate unique QR codes for every order to track payments automatically.',
    icon: QrCode
  },
  {
    id: '6',
    title: '24x7 WhatsApp Support',
    description: 'Get instant help whenever you need it through our dedicated support channel.',
    icon: Headphones
  },
  {
    id: '7',
    title: 'Direct UPI Intent',
    description: 'Open UPI apps directly on mobile for a smoother payment experience.',
    icon: LayoutGrid
  },
  {
    id: '8',
    title: 'Bank-Grade Security',
    description: 'Your data is protected with state-of-the-art encryption standards.',
    icon: ShieldCheck
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Starter',
    price: '₹500',
    period: '/month',
    description: 'Perfect for small businesses just getting started.',
    features: [
      '0% Transaction Fee',
      'Real-time Settlements',
      'Unlimited Transactions',
      'Basic Dashboard',
      'Email Support'
    ]
  },
  {
    id: 'semi-annual',
    name: 'Growth',
    price: '₹1500',
    period: '/6 months',
    description: 'Save 50% with our most popular plan for growing teams.',
    features: [
      'Everything in Starter',
      'Priority WhatsApp Support',
      'Dynamic QR Codes',
      'PhonePe & Paytm Integration',
      'Advanced Analytics'
    ],
    isPopular: true
  },
  {
    id: 'annual',
    name: 'Enterprise',
    price: '₹2500',
    period: '/year',
    description: 'Maximum savings for established businesses.',
    features: [
      'Everything in Growth',
      'Dedicated Account Manager',
      'Custom API Access',
      'White-label Options',
      'Highest Priority Support'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Kumar',
    role: 'Founder',
    company: 'TechRetail',
    content: "Yam UPI transformed how we accept payments. The zero transaction fee model saved us thousands in the first month alone.",
    avatar: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: 't2',
    name: 'Priya Sharma',
    role: 'Operations Head',
    company: 'FreshMart',
    content: "Integration was a breeze. The dynamic QR code feature helped us automate our order tracking completely.",
    avatar: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: 't3',
    name: 'Amit Patel',
    role: 'Freelancer',
    company: 'DesignStudio',
    content: "I love the clean dashboard and the instant settlements. It's reliable and the support team is super responsive.",
    avatar: 'https://picsum.photos/100/100?random=3'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do I really pay 0% transaction fees?",
    answer: "Yes! We operate on a subscription model. Once you subscribe to a plan, you pay 0% fees on all your transactions."
  },
  {
    question: "How long does it take to integrate?",
    answer: "Most businesses go live within 10 minutes. Our documentation is comprehensive and our support team is ready to help."
  },
  {
    question: "Is my money safe?",
    answer: "Absolutely. We use bank-grade security and encryption. Payments go directly from the customer to your bank account."
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Yes, you can upgrade your plan at any time. The remaining balance of your current plan will be adjusted."
  }
];
