export type DisciplineId =
  | "web-ai"
  | "graphic-design"
  | "social-media"
  | "content-writing"
  | "videography-photography"
  | "personal-branding"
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
  belief?: string;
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
    id: "content-writing",
    number: "04",
    tabLabel: "Content Writing",
    title: "Content Writing",
    badge: "Content Strategy & Copywriting",
    hook: "Your business has something worth selling. But are your words giving customers a reason to buy?",
    intro:
      "People don't just buy products or services; they buy the value, trust, and stories behind them. Generic captions, confusing website copy, and weak messaging can make even a great business forgettable. We turn your business ideas into compelling words that capture attention, communicate value, and move customers closer to making a decision.",
    solvesHeading: "What Content Writing solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "Your content gets published, but it doesn't connect. Potential customers don't understand what makes your business different, why they should trust you, or why they should choose you over competitors. Without the right words, even your best offers can go unnoticed.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We create strategic, audience-focused content that speaks directly to your customers. From website copy, SEO blogs, social media captions, and ad copy to brand storytelling and campaign messaging, every word is written with a clear purpose.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "Clearer brand communication, stronger customer trust, better audience engagement, and more compelling reasons to buy. We turn your words into a business asset that attracts attention, builds connections, and creates sales opportunities.",
      },
    ],
    buildsHeading: "What We Create for Your Business",
    builds: [
      {
        lead: "We make your brand sound different.",
        detail: "Developing a unique tone of voice that makes your business recognisable.",
      },
      {
        lead: "We turn your business into a story.",
        detail: "Crafting brand narratives that connect with customers beyond just products and prices.",
      },
      {
        lead: "We write words that sell your value.",
        detail: "Creating persuasive copy that explains why customers should choose you.",
      },
      {
        lead: "We make your website speak for you.",
        detail: "Writing clear, conversion-focused website content that builds trust and encourages enquiries.",
      },
      {
        lead: "We help customers find you.",
        detail: "Creating SEO-focused blogs and website content around what your potential customers search for.",
      },
      {
        lead: "We make social media worth reading.",
        detail: "Writing engaging captions, hooks, and carousel content that encourage people to stop and interact.",
      },
      {
        lead: "We make your ads more persuasive.",
        detail: "Developing compelling headlines and ad copy that motivate customers to take action.",
      },
      {
        lead: "We simplify complex ideas.",
        detail: "Turning technical products, services, and business information into easy-to-understand content.",
      },
      {
        lead: "We keep your messaging consistent.",
        detail: "Maintaining the same brand voice across websites, social media, campaigns, and marketing materials.",
      },
      {
        lead: "We write with a purpose.",
        detail: "Making every piece of content work towards awareness, trust, engagement, or conversion.",
      },
    ],
    comparisonHeading: "WHY OUR CONTENT DOES MORE THAN JUST FILL SPACE.",
    traditionalTitle: "Traditional Content Writing",
    traditionalPoints: [
      "Writes generic captions that could belong to any business.",
      "Focuses on word count instead of customer understanding.",
      "Uses trending phrases without considering brand personality.",
      "Describes products without communicating their real value.",
      "Publishes content without a clear marketing objective.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Researches your audience before choosing the right words.",
      "Creates brand-specific messaging that sounds authentic and memorable.",
      "Uses storytelling to make your business more relatable.",
      "Turns product features into customer-focused benefits.",
      "Connects every piece of content to a larger marketing and business goal.",
    ],
  },
  {
    id: "videography-photography",
    number: "05",
    tabLabel: "Videography & Photography",
    title: "Videography & Photography",
    badge: "Visual Production & Brand Storytelling",
    hook: "Your products deserve more than ordinary pictures. Are your visuals making customers want what you sell?",
    intro:
      "Customers often see your brand before they experience your product or service. Poor-quality visuals, repetitive shots, and lifeless videos can make even the best offerings look ordinary. We turn your products, people, and brand stories into compelling visual experiences that capture attention, build desire, and make customers take notice.",
    solvesHeading: "What Videography & Photography solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "Your products have value, but your visuals aren't communicating it. Poor lighting, unplanned shoots, repetitive content, and generic product images make your brand blend into the competition. Customers scroll past because they don't see a reason to stop.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We bring your brand to life through professional photography and creative video production. From product shoots, brand films, promotional videos, and reels to behind-the-scenes stories and campaign visuals, we plan and produce content that showcases your business at its best.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "Stronger visual identity, better product presentation, increased audience interest, and more engaging marketing campaigns. We help customers see the value behind your brand before they even make a purchase.",
      },
    ],
    buildsHeading: "What We Create for Your Business",
    builds: [
      {
        lead: "We make your products look irresistible.",
        detail: "Professional product photography that highlights details, quality, and value.",
      },
      {
        lead: "We tell your brand story visually.",
        detail: "Brand films and promotional videos that communicate what makes your business different.",
      },
      {
        lead: "We create reels people want to watch.",
        detail: "Engaging short-form videos designed for social media attention and audience retention.",
      },
      {
        lead: "We bring your campaigns to life.",
        detail: "Creative photoshoots and videos built around your marketing ideas and campaign objectives.",
      },
      {
        lead: "We capture the details that matter.",
        detail: "High-quality images that showcase craftsmanship, features, textures, and experiences.",
      },
      {
        lead: "We make your business feel human.",
        detail: "Behind-the-scenes videos, team moments, and customer-focused storytelling that build connection.",
      },
      {
        lead: "We showcase your space and experience.",
        detail: "Professional photography and videos for restaurants, retail stores, interiors, and businesses.",
      },
      {
        lead: "We plan before we shoot.",
        detail: "Creative concepts, shot lists, and visual direction to make every production purposeful.",
      },
      {
        lead: "We make every frame brand-ready.",
        detail: "Professional editing, colour grading, sound, and post-production that maintain visual consistency.",
      },
      {
        lead: "We create content across platforms.",
        detail: "Delivering visuals in formats suited to websites, advertisements, Instagram, and other digital channels.",
      },
    ],
    comparisonHeading: "WHY OUR VISUAL PRODUCTION DOES MORE THAN JUST LOOK GOOD.",
    traditionalTitle: "Traditional Production Agencies",
    traditionalPoints: [
      "Shoots products without understanding the brand's marketing goals.",
      "Relies on repetitive angles and predictable concepts.",
      "Focuses on camera quality instead of storytelling.",
      "Delivers beautiful footage without considering how it will be used.",
      "Creates one-off visuals without a consistent brand direction.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Plans every shoot around your brand, audience, and business objectives.",
      "Develops creative concepts that make your business stand out.",
      "Combines cinematography, storytelling, and visual direction.",
      "Produces platform-ready content designed for multiple marketing channels.",
      "Connects every shoot to a larger content and campaign strategy.",
    ],
    belief: "OUR BELIEF: DON'T JUST SHOW CUSTOMERS WHAT YOU SELL. MAKE THEM FEEL WHY THEY SHOULD WANT IT.",
  },
  {
    id: "personal-branding",
    number: "06",
    tabLabel: "Personal Branding",
    title: "Personal Branding",
    badge: "Personal Brand Strategy & Growth",
    hook: "People trust people before they trust businesses. Are you building a name people remember or staying behind your brand?",
    intro:
      "You might have years of experience, valuable knowledge, and a great business, but if nobody knows the person behind it, you're missing opportunities to build influence and trust. We help entrepreneurs, founders, and professionals turn their expertise, personality, and ideas into a powerful personal brand that attracts the right audience and creates new business opportunities.",
    solvesHeading: "What Personal Branding solves for your growth",
    solves: [
      {
        number: "01",
        label: "The Problem",
        text: "You're good at what you do, but your expertise isn't visible. Your competitors are building authority, attracting opportunities, and becoming familiar names in the industry while your knowledge remains behind the scenes.",
      },
      {
        number: "02",
        label: "Our Solution",
        text: "We build your personal brand with a clear strategy that reflects who you are and what you stand for. From positioning and content planning to personal storytelling, professional shoots, social media management, and audience engagement, we help your voice reach the right people.",
      },
      {
        number: "03",
        label: "The Business Gain",
        text: "Greater visibility, stronger professional credibility, industry authority, valuable connections, and more opportunities for partnerships, clients, and business growth. We help turn your name into an asset that creates opportunities beyond traditional advertising.",
      },
    ],
    buildsHeading: "What We Build for Your Personal Brand",
    builds: [
      {
        lead: "We find what makes you worth following.",
        detail: "Identifying your expertise, personality, strengths, and unique perspective.",
      },
      {
        lead: "We position you as an authority.",
        detail: "Building a clear identity around what you know and what you want to be known for.",
      },
      {
        lead: "We turn your knowledge into content.",
        detail: "Transforming your experience, opinions, and insights into engaging posts, reels, and videos.",
      },
      {
        lead: "We make your story relatable.",
        detail: "Creating authentic storytelling that helps people connect with the person behind the expertise.",
      },
      {
        lead: "We build your digital presence.",
        detail: "Developing a consistent and professional presence across relevant social platforms.",
      },
      {
        lead: "We make your voice recognisable.",
        detail: "Establishing a distinctive communication style that reflects your personality.",
      },
      {
        lead: "We create content people trust.",
        detail: "Sharing valuable insights, industry knowledge, experiences, and practical advice.",
      },
      {
        lead: "We put you in front of the right audience.",
        detail: "Developing content strategies that improve relevant reach and visibility.",
      },
      {
        lead: "We turn visibility into opportunities.",
        detail: "Building clear pathways for enquiries, collaborations, partnerships, and business leads.",
      },
      {
        lead: "We grow your influence consistently.",
        detail: "Tracking content performance and refining your strategy as your personal brand evolves.",
      },
    ],
    comparisonHeading: "WHY OUR PERSONAL BRANDING DOES MORE THAN JUST BUILD FOLLOWERS.",
    traditionalTitle: "Traditional Personal Branding",
    traditionalPoints: [
      "Posts motivational quotes without showcasing real expertise.",
      "Focuses on follower count instead of professional credibility.",
      "Creates scripted content that doesn't reflect the person's personality.",
      "Follows trends without establishing a distinct identity.",
      "Publishes content without connecting visibility to business opportunities.",
    ],
    nextStepTitle: "The Next Step Approach",
    nextStepPoints: [
      "Builds positioning around your actual expertise and experience.",
      "Creates authority through valuable, informative, and relatable content.",
      "Develops storytelling that reflects your authentic personality.",
      "Establishes a recognisable voice and consistent digital identity.",
      "Connects personal visibility with meaningful professional and business opportunities.",
    ],
  },
  {
    id: "brand-strategy",
    number: "07",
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
