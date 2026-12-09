export type DisciplineId =
  | "web-ai"
  | "graphic-design"
  | "social-media"
  | "brand-strategy";

export interface DisciplineStep {
  number: string;
  label: string;
  text: string;
}

export interface DisciplineDeliverable {
  lead: string;
  detail: string;
}

export interface DisciplineData {
  id: DisciplineId;
  number: string;
  tabLabel: string;
  title: string;
  badge: string;
  hook: string;
  intro: string;
  solvesHeading: string;
  solves: DisciplineStep[];
  buildsHeading: string;
  builds: DisciplineDeliverable[];
  comparisonHeading: string;
  traditionalTitle: string;
  traditionalPoints: string[];
  nextStepTitle: string;
  nextStepPoints: string[];
}

export const REVENUE_FORMULA_HERO = {
  eyebrow: "THE REVENUE FORMULA",
  headlinePrefix: "WE TURN ATTENTION INTO",
  headlineAccent: "CASH FLOW.",
  paragraphs: [
    "Getting views but no enquiries? Spending on ads without seeing returns? Losing potential customers because your brand isn't standing out?",
    "That's where we step in. We identify what's holding your business back, build the right marketing strategy, and connect creativity, technology, and performance to turn missed opportunities into paying customers.",
  ],
  kicker: "Because attention is good. Revenue is better.",
};

export const SERVICES_DISCIPLINES: DisciplineData[] = [
  {
    id: "web-ai",
    number: "01",
    tabLabel: "Website Development",
    title: "Website Development",
    badge: "Web & AI Engineering",
    hook: "Your website is your hardest-working salesperson. Is yours closing deals or losing them?",
    intro:
      "Your website might be the first place potential customers meet your brand. If it's slow, confusing, or fails to build trust, you're losing business before the conversation even starts. We build high-performing websites that capture attention, build confidence, and turn visitors into paying customers.",
    solvesHeading: "What Website Design & Engineering solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "Potential customers visit your website but leave without enquiring. Slow loading, confusing navigation, outdated designs, and complicated buying journeys can cost you customers before you even speak to them.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We build high-performing websites and intelligent digital systems designed around your business. From conversion-focused design and seamless user experiences to AI-powered automation and custom CRM solutions, we make technology work for your growth.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "More enquiries, smoother customer journeys, less manual work, and better opportunities to convert visitors into paying customers. Your website works around the clock, even when your business is closed.",
      },
    ],
    buildsHeading: "What We Build for Your Business",
    builds: [
      {
        lead: "We turn visitors into customers.",
        detail: "Website designs built to encourage enquiries, bookings, and purchases.",
      },
      {
        lead: "We make your first impression count.",
        detail: "Modern, professional designs that make customers trust your brand.",
      },
      {
        lead: "We make your website work everywhere.",
        detail:
          "Responsive experiences that look and perform beautifully on mobile, tablet, and desktop.",
      },
      {
        lead: "We eliminate the frustrating wait.",
        detail:
          "Fast-loading websites that keep visitors engaged instead of sending them away.",
      },
      {
        lead: "We simplify the customer journey.",
        detail:
          "Clear navigation and strategically placed CTAs that make taking the next step effortless.",
      },
      {
        lead: "We automate repetitive work.",
        detail:
          "AI-powered solutions that handle routine tasks and save your team valuable time.",
      },
      {
        lead: "We connect your business systems.",
        detail:
          "Custom CRM integrations that organise enquiries, customer data, and follow-ups.",
      },
      {
        lead: "We build around your business needs.",
        detail:
          "Custom features and functionalities instead of forcing you into generic templates.",
      },
      {
        lead: "We make your website easy to manage.",
        detail:
          "Simple content management so your business can evolve without starting over.",
      },
      {
        lead: "We keep your digital engine running.",
        detail:
          "Ongoing maintenance, performance improvements, and technical support as your business grows.",
      },
    ],
    comparisonHeading: "WHY OUR MARKETING DOES MORE THAN JUST LOOK GOOD.",
    traditionalTitle: "Traditional Marketing Agencies",
    traditionalPoints: [
      "Focuses on posting regularly rather than generating business opportunities.",
      "Runs ads without understanding your ideal customers or buying behaviour.",
      "Builds attractive websites that look good but fail to convert visitors.",
      "Reports likes, views and followers instead of meaningful business results.",
      "Treats every business with the same recycled marketing strategy.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Builds marketing strategies around your business goals and revenue opportunities.",
      "Targets the right audience based on customer intent and buying behaviour.",
      "Creates conversion-focused websites that turn visitors into potential customers.",
      "Connects campaigns to enquiries through WhatsApp, CRM and follow-up systems.",
      "Combines strategy, creativity, technology and performance under one team.",
    ],
  },
  {
    id: "graphic-design",
    number: "02",
    tabLabel: "Graphic Design",
    title: "Graphic Design",
    badge: "Visual Identity & Creative Design",
    hook: "Your brand is being judged before your business gets a chance to speak. Do your visuals make customers stop or scroll past?",
    intro:
      "Your designs are often the first impression customers have of your business. Generic creatives, inconsistent branding, and forgettable visuals make it harder to stand out and earn trust. We create strategic, scroll-stopping designs that communicate your value, strengthen your brand identity, and turn attention into customer interest.",
    solvesHeading: "What Graphic Design solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "Your products might be great, but if your visuals look ordinary, customers may overlook your brand. Inconsistent designs, weak communication, and template-based creatives make your business blend into the competition instead of standing out.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We create purposeful designs that make your brand instantly recognisable. From brand identity and social media creatives to advertising campaigns, brochures, and marketing materials, every visual is designed to communicate clearly, capture attention, and build customer trust.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "Stronger brand recognition, better audience engagement, greater customer confidence, and more impactful marketing campaigns. We turn your brand's visual identity into an advantage that helps customers remember you, recognise your value, and choose your business.",
      },
    ],
    buildsHeading: "What We Create for Your Business",
    builds: [
      {
        lead: "We make your brand impossible to ignore.",
        detail: "Scroll-stopping creatives that capture attention and make customers pause.",
      },
      {
        lead: "We build a recognisable identity.",
        detail: "Consistent colours, typography, and visual language that make your brand memorable.",
      },
      {
        lead: "We turn products into desire.",
        detail:
          "Product-focused designs that highlight value and make customers want to know more.",
      },
      {
        lead: "We make your message impossible to miss.",
        detail:
          "Clear visual communication that explains your offer without overwhelming your audience.",
      },
      {
        lead: "We design for engagement.",
        detail:
          "Social media posts, carousels, and creatives that encourage customers to interact with your brand.",
      },
      {
        lead: "We make your advertisements work harder.",
        detail:
          "Campaign visuals designed to capture attention and motivate customers to take action.",
      },
      {
        lead: "We give your brand a professional edge.",
        detail:
          "Brochures, catalogues, presentations, and marketing materials that build credibility.",
      },
      {
        lead: "We make every campaign visually consistent.",
        detail: "Connected designs that create a familiar brand experience across platforms.",
      },
      {
        lead: "We turn ordinary ideas into powerful visuals.",
        detail: "Creative concepts that differentiate your business from competitors.",
      },
      {
        lead: "We design with business goals in mind.",
        detail:
          "Every creative has a purpose: attract attention, communicate value, build trust, or drive action.",
      },
    ],
    comparisonHeading: "WHY OUR DESIGNS DO MORE THAN JUST LOOK GOOD.",
    traditionalTitle: "Traditional Design Agencies",
    traditionalPoints: [
      "Creates attractive graphics without understanding the business objective.",
      "Uses the same templates and layouts for different brands.",
      "Focuses on aesthetics while ignoring customer psychology and buying behaviour.",
      "Designs individual posts without maintaining a consistent brand identity.",
      "Delivers creatives that look good but fail to communicate why customers should choose you.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Creates every design around your brand positioning and marketing goals.",
      "Develops original concepts that make your business stand out.",
      "Combines visual storytelling with customer psychology to influence buying decisions.",
      "Maintains a consistent visual identity across every customer touchpoint.",
      "Designs with purpose, turning attention into brand recognition, trust, and sales opportunities.",
    ],
  },
  {
    id: "social-media",
    number: "03",
    tabLabel: "Social Media Management",
    title: "Social Media Management",
    badge: "Social Media Strategy & Growth",
    hook: "Your customers are scrolling every day. Is your brand giving them a reason to stop, follow, and buy?",
    intro:
      "Posting regularly doesn't mean your business is growing. Random content, inconsistent branding, and posts without a clear strategy can leave your social media active but your sales unchanged. We turn your social media presence into a customer-building channel through strategic content, creative storytelling, and consistent management that keeps your brand relevant and drives business opportunities.",
    solvesHeading: "What Social Media Management solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "Your business is posting, but the results aren't showing. Low engagement, inconsistent content, irrelevant followers, and zero enquiries can make social media feel like an expense rather than a business asset. Meanwhile, your competitors are building the attention and trust you could be earning.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We take charge of your social media with a clear growth strategy. From audience research, content planning, reels, creative production, captions, and publishing to community engagement, we make every post part of a bigger business goal.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "A stronger brand presence, a more engaged audience, increased customer trust, and more opportunities to generate enquiries and sales. We turn your social media from a posting platform into a channel that supports business growth.",
      },
    ],
    buildsHeading: "What We Do for Your Business",
    builds: [
      {
        lead: "We understand your audience first.",
        detail: "Researching who your customers are, what they care about, and what makes them buy.",
      },
      {
        lead: "We give your brand a clear direction.",
        detail: "Building a content strategy that connects every post to your business goals.",
      },
      {
        lead: "We make people stop scrolling.",
        detail: "Creating engaging reels, carousels, and creatives that capture attention.",
      },
      {
        lead: "We turn your products into stories.",
        detail:
          "Showcasing what makes your business different instead of simply posting product pictures.",
      },
      {
        lead: "We keep your brand consistent.",
        detail: "Planning and publishing content regularly so your business stays relevant.",
      },
      {
        lead: "We make trends work for your brand.",
        detail:
          "Identifying relevant trends and adapting them to your business personality.",
      },
      {
        lead: "We build conversations, not just followers.",
        detail:
          "Creating content that encourages comments, shares, saves, and genuine interactions.",
      },
      {
        lead: "We strengthen your brand identity.",
        detail:
          "Maintaining a consistent tone, visual style, and message across your social platforms.",
      },
      {
        lead: "We turn interest into enquiries.",
        detail:
          "Using strategic CTAs and enquiry pathways to move potential customers closer to buying.",
      },
      {
        lead: "We track what actually works.",
        detail:
          "Analysing reach, engagement, audience behaviour, and enquiries to improve the next month's strategy.",
      },
    ],
    comparisonHeading: "WHY OUR SOCIAL MEDIA MANAGEMENT DOES MORE THAN JUST POST.",
    traditionalTitle: "Traditional Social Media Agencies",
    traditionalPoints: [
      "Posts content just to maintain a calendar, not to achieve business goals.",
      "Uses repetitive templates and generic captions across different businesses.",
      "Follows every trend without checking whether it suits the brand.",
      "Chases followers and likes without focusing on potential customers.",
      "Uploads content and waits for results instead of analysing performance.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Builds content around your customers, industry, and business objectives.",
      "Creates original reels, carousels, and campaigns with a clear creative direction.",
      "Uses relevant trends, storytelling, and audience insights to capture attention.",
      "Focuses on building an audience that can become actual customers.",
      "Studies performance and continuously improves the content strategy.",
    ],
  },
  {
    id: "brand-strategy",
    number: "04",
    tabLabel: "Brand Strategy",
    title: "Brand Strategy",
    badge: "Brand Strategy & Positioning",
    hook: "Your business has a name. But does it have an identity people remember, recognise, and choose?",
    intro:
      "A great product alone doesn't build a powerful brand. Without clear positioning, a consistent message, and a reason to stand out, your business risks becoming just another option in the market. We build brand strategies that give your business a clear identity, a distinct voice, and a meaningful place in your customers' minds.",
    solvesHeading: "What Brand Strategy solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "Customers struggle to understand what makes your business different. Inconsistent messaging, unclear positioning, and a lack of brand direction make it difficult to build recognition, earn trust, and stand apart from competitors.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We define what your brand stands for and why customers should choose you. Through market research, competitor analysis, audience understanding, brand positioning, messaging, and identity development, we create a clear strategic direction for your business.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "Stronger brand recognition, clearer communication, customer trust, and a distinct competitive advantage. We help turn your business from another name in the market into a brand customers remember and prefer.",
      },
    ],
    buildsHeading: "What We Build for Your Business",
    builds: [
      {
        lead: "We discover what makes you different.",
        detail: "Identifying your strengths, values, and competitive advantages.",
      },
      {
        lead: "We understand your ideal customers.",
        detail: "Researching customer needs, expectations, motivations, and buying behaviour.",
      },
      {
        lead: "We position you ahead of the competition.",
        detail: "Finding the space your brand can uniquely own in the market.",
      },
      {
        lead: "We give your brand a clear identity.",
        detail: "Defining your brand personality, voice, tone, and core values.",
      },
      {
        lead: "We create a message people remember.",
        detail: "Developing a strong brand story, tagline, and communication strategy.",
      },
      {
        lead: "We build your visual direction.",
        detail: "Establishing the creative guidelines that make your brand instantly recognisable.",
      },
      {
        lead: "We make your brand consistent.",
        detail:
          "Connecting your messaging and identity across websites, social media, advertising, and customer experiences.",
      },
      {
        lead: "We plan your market entry.",
        detail:
          "Creating a strategic direction for launching new brands, products, or services.",
      },
      {
        lead: "We help you stand out.",
        detail: "Identifying competitor gaps and opportunities to differentiate your business.",
      },
      {
        lead: "We create a foundation for growth.",
        detail:
          "Building a brand strategy that can evolve as your business expands.",
      },
    ],
    comparisonHeading: "WHY OUR BRAND STRATEGY BUILDS MORE THAN JUST A LOGO.",
    traditionalTitle: "Traditional Branding Agencies",
    traditionalPoints: [
      "Focuses on logos and colours without understanding the business.",
      "Copies industry trends instead of identifying a unique market position.",
      "Creates taglines without defining a meaningful brand message.",
      "Treats branding as a one-time design project.",
      "Delivers attractive brand guidelines without a clear growth direction.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Starts with business goals, market research, and customer understanding.",
      "Creates positioning that gives customers a reason to choose your brand.",
      "Builds a compelling story and communication strategy around your value.",
      "Connects brand identity across every customer touchpoint.",
      "Develops a long-term brand foundation designed to support recognition, trust, and business growth.",
    ],
  },
];
