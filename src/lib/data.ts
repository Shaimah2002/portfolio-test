export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  category: string;
  imageId: string;
  span: number;
  overview: {
    role: string;
    duration: string;
    challenge: string;
    solution: string;
  };
  process: {
    title: string;
    content: string;
    imageId?: string;
  }[];
  learnings: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    slug: 'fintech-app-redesign',
    title: 'Fintech App Redesign',
    category: 'UX Research & UI Design',
    imageId: 'case-study-1',
    span: 2,
    overview: {
      role: 'Lead Product Designer',
      duration: '6 Months',
      challenge:
        'The existing fintech app suffered from low user engagement and a cluttered interface, making it difficult for users to manage their finances effectively.',
      solution:
        'Redesigned the entire app with a focus on a clean, intuitive user interface and a streamlined user flow. Introduced a personalized dashboard and simplified navigation to enhance user experience.',
    },
    process: [
      {
        title: 'Discovery & Research',
        content:
          'Conducted user interviews and competitor analysis to identify pain points and opportunities. Created user personas and journey maps to guide the design process.',
      },
      {
        title: 'Wireframing & Prototyping',
        content:
          'Developed low-fidelity wireframes to establish the information architecture, then moved to high-fidelity prototypes in Figma for user testing.',
        imageId: 'wireframe-1',
      },
      {
        title: 'User Testing',
        content:
          'Performed several rounds of usability testing, gathering feedback to iterate on the design. This led to significant improvements in task completion rates.',
        imageId: 'user-flow-1',
      },
      {
        title: 'Final UI & Delivery',
        content:
          'Created a comprehensive design system and delivered pixel-perfect mockups and assets to the development team, ensuring a smooth handoff.',
      },
    ],
    learnings:
      'This project reinforced the importance of a user-centered design approach from start to finish. Continuous feedback loops with users were crucial in creating a product that truly met their needs.',
  },
  {
    id: '2',
    slug: 'saas-platform-ui',
    title: 'SaaS Platform UI',
    category: 'UI Design System',
    imageId: 'case-study-2',
    span: 1,
    overview: {
      role: 'UI/UX Designer',
      duration: '4 Months',
      challenge: 'The SaaS platform lacked a consistent visual identity, leading to a fragmented and confusing user experience across different modules.',
      solution: 'Developed a comprehensive UI design system from the ground up, including components, typography, color palettes, and guidelines to ensure consistency.',
    },
    process: [
      {
        title: 'Audit & Systemization',
        content: 'Audited the existing interface to identify all unique components and styles. Grouped and categorized them to form the basis of the new design system.',
      },
      {
        title: 'Component Library Development',
        content: 'Designed and built a robust library of reusable components in Figma, complete with variants and auto-layout to speed up future design and development.',
      },
    ],
    learnings: 'Building a design system requires meticulous planning and collaboration with developers. It is a living project that evolves with the product.',
  },
  {
    id: '3',
    slug: 'mobile-social-app',
    title: 'Mobile Social App',
    category: 'UX Research',
    imageId: 'case-study-3',
    span: 1,
    overview: {
      role: 'UX Researcher',
      duration: '3 Months',
      challenge: 'A startup wanted to create a new social media app for a niche community but needed to validate their core concept and define key features.',
      solution: 'Led an in-depth research phase, including surveys, interviews, and competitive analysis, to provide actionable insights and a clear product roadmap.',
    },
    process: [
      {
        title: 'Market & User Research',
        content: 'Deployed surveys to a target demographic of 500+ participants and conducted 1-on-1 interviews to understand user behaviors, needs, and motivations.',
      },
      {
        title: 'Synthesis & Recommendations',
        content: 'Analyzed research data to produce a detailed report outlining key user personas, feature priorities, and strategic recommendations for the app\'s MVP.',
      },
    ],
    learnings: 'Thorough upfront research is invaluable for mitigating risk and ensuring that the product being built is aligned with a genuine user need.',
  },
  {
    id: '4',
    slug: 'ecommerce-experience',
    title: 'E-commerce Experience',
    category: 'Web Design',
    imageId: 'case-study-4',
    span: 2,
    overview: {
      role: 'Web Designer',
      duration: '5 Months',
      challenge: 'An online retailer was experiencing high cart abandonment rates and low conversion on their outdated website.',
      solution: 'Redesigned the entire e-commerce website, focusing on a frictionless checkout process, improved product discovery, and a mobile-first responsive design.',
    },
    process: [
      {
        title: 'Analytics & Heuristic Evaluation',
        content: 'Analyzed user behavior data and conducted a heuristic evaluation of the existing site to pinpoint major usability issues in the conversion funnel.',
      },
      {
        title: 'A/B Testing & Optimization',
        content: 'Designed and ran A/B tests on critical pages like the product detail page and checkout flow, using the results to inform the final design direction.',
      },
    ],
    learnings: 'Data-driven design is key in e-commerce. Small optimizations, validated by A/B testing, can have a massive impact on conversion rates and revenue.',
  },
];
