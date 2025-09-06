// Mock data for OmnilQ AI Marketing Pro landing page

export const companyInfo = {
  name: "OmnilQ",
  product: "AI Marketing Pro",
  tagline: "Transform Your Marketing with Intelligent Automation",
  description: "The most advanced AI-powered marketing platform that automatically optimizes campaigns, generates content, and drives conversions across all channels."
};

export const heroStats = [
  { label: "Conversion Rate Increase", value: "312%" },
  { label: "Time Saved Weekly", value: "40hrs" },
  { label: "Active Campaigns", value: "10K+" },
  { label: "Enterprise Clients", value: "500+" }
];

export const features = [
  {
    id: 1,
    title: "Intelligent Campaign Optimization",
    description: "AI automatically adjusts your campaigns in real-time, maximizing ROI across all marketing channels.",
    icon: "Brain"
  },
  {
    id: 2,
    title: "Content Generation Engine",
    description: "Generate high-converting copy, social posts, and email campaigns with our advanced language models.",
    icon: "FileText"
  },
  {
    id: 3,
    title: "Predictive Analytics",
    description: "Forecast campaign performance and customer behavior with 95% accuracy using machine learning.",
    icon: "TrendingUp"
  },
  {
    id: 4,
    title: "Multi-Channel Integration",
    description: "Seamlessly connect Google Ads, Facebook, LinkedIn, email platforms, and 50+ marketing tools.",
    icon: "Network"
  },
  {
    id: 5,
    title: "Real-Time Personalization",
    description: "Deliver personalized experiences to each visitor with dynamic content and product recommendations.",
    icon: "Users"
  },
  {
    id: 6,
    title: "Advanced Attribution",
    description: "Track every touchpoint in the customer journey with precise multi-touch attribution modeling.",
    icon: "Target"
  }
];

export const pricingPlans = [
  {
    name: "Starter",
    price: { monthly: 99, annual: 79 },
    description: "Perfect for small businesses getting started with AI marketing",
    features: [
      "Up to 3 campaigns",
      "Basic AI optimization",
      "Email support",
      "Standard integrations",
      "Monthly reports"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: { monthly: 299, annual: 239 },
    description: "Advanced features for growing marketing teams",
    features: [
      "Unlimited campaigns",
      "Advanced AI optimization",
      "Priority support",
      "All integrations",
      "Real-time analytics",
      "A/B testing",
      "Custom audiences"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: { monthly: 999, annual: 799 },
    description: "Full-scale solution for large organizations",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom AI models",
      "White-label options",
      "Advanced security",
      "SLA guarantee",
      "Custom integrations"
    ],
    popular: false
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CMO",
    company: "TechFlow Solutions",
    content: "OmnilQ increased our conversion rates by 312% in just 3 months. The AI optimization is incredibly sophisticated.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Marketing Director",
    company: "GrowthCorp",
    content: "The content generation feature alone saves us 40 hours per week. It's like having a team of expert copywriters.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Emily Watson",
    role: "VP Marketing",
    company: "InnovateLab",
    content: "Predictive analytics helped us forecast trends and adjust strategy before competitors. Game-changing platform.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

export const demoPrompts = [
  {
    id: 1,
    prompt: "Generate a high-converting email campaign for our new product launch",
    response: `**Subject Line Options:**
1. "🚀 Launching Tomorrow: Your AI Marketing Revolution Starts Here"
2. "Early Access: The Marketing Tool Everyone's Talking About"
3. "Ready to 10x Your Conversion Rates?"

**Email Body:**
Hi [Name],

Tomorrow marks a revolutionary moment in marketing automation. OmnilQ AI Marketing Pro is officially launching, and as a valued subscriber, you get exclusive early access.

**What makes this different?**
✅ 312% average conversion rate increase
✅ Fully automated campaign optimization  
✅ Real-time content generation
✅ Predictive analytics that actually work

**Limited Time: 50% Off First 3 Months**
Use code LAUNCH50 - expires in 48 hours

[Get Early Access Now]

Best regards,
The OmnilQ Team`
  },
  {
    id: 2,
    prompt: "Optimize our Google Ads campaign for better CTR",
    response: `**Campaign Optimization Analysis Complete**

**Current Performance:**
- CTR: 2.3% → Target: 4.8%
- CPC: $3.45 → Target: $2.10
- Quality Score: 6/10 → Target: 9/10

**AI Recommendations:**

**1. Ad Copy Optimization**
• Headline 1: "Transform Marketing ROI with AI" → "312% ROI Increase Guaranteed"
• Headline 2: "Advanced Marketing Platform" → "Used by 500+ Enterprise Clients"
• Description: Add social proof and urgency

**2. Keyword Strategy**
• Remove: "marketing software" (low QS)
• Add: "ai marketing automation" (high intent)
• Bid increase: "marketing optimization" (+23%)

**3. Landing Page Sync**
• Match ad message to landing page headline
• Add conversion-focused CTAs

**Expected Results:**
🎯 CTR: +108% increase
💰 CPC: -39% reduction
📈 Conversions: +156% boost

**Auto-implement changes?** [Yes] [Review First]`
  },
  {
    id: 3,
    prompt: "Create a social media content calendar for this month",
    response: `**December 2024 Social Media Calendar Generated**

**Week 1 (Dec 1-7): Holiday Marketing Focus**
📅 **Monday:** "How AI is revolutionizing holiday campaigns" (LinkedIn thought leadership)
📅 **Wednesday:** "5 last-minute holiday marketing hacks" (Twitter thread)  
📅 **Friday:** Client success story carousel (Instagram)

**Week 2 (Dec 8-14): Product Education**
📅 **Monday:** "Behind the scenes: How our AI optimization works" (LinkedIn video)
📅 **Wednesday:** "Common marketing mistakes AI prevents" (Twitter)
📅 **Friday:** Feature spotlight: Predictive Analytics (Instagram Reel)

**Week 3 (Dec 15-21): Social Proof**
📅 **Monday:** Customer testimonial video (LinkedIn)
📅 **Wednesday:** "Year in review: 2024 marketing trends" (Twitter)
📅 **Friday:** Team holiday message + company culture (Instagram Stories)

**Week 4 (Dec 22-28): Year-End & Planning**
📅 **Monday:** "2025 marketing predictions from our AI" (LinkedIn article)
📅 **Wednesday:** "Thank you to our community" (Twitter)
📅 **Friday:** "Planning 2025? Start with AI" (Instagram)

**Content Themes:**
🎨 Brand Colors: #DAFF01 accent on dark backgrounds
📊 Include data/stats in every post
🎯 CTA: Book demo or start free trial
#️⃣ Hashtags: #AIMarketing #MarketingAutomation #OmnilQ

**Auto-schedule all posts?** [Yes] [Customize First]`
  }
];

export const navigationLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Demo", href: "#demo" },
  { name: "About", href: "#about" }
];

export const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Demo", href: "#demo" },
    { name: "Integrations", href: "#integrations" }
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Careers", href: "#careers" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" }
  ],
  support: [
    { name: "Help Center", href: "#help" },
    { name: "Documentation", href: "#docs" },
    { name: "API Reference", href: "#api" },
    { name: "Status", href: "#status" }
  ],
  legal: [
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Terms of Service", href: "#terms" },
    { name: "Cookie Policy", href: "#cookies" },
    { name: "GDPR", href: "#gdpr" }
  ]
};