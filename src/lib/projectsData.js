// ✏️ Edit everything in this file to personalise your portfolio.
// No external APIs are used, so the site can never break because an API is down.

export const DEVELOPER_PROFILE = {
  name: 'Haileab Habte',
  role: 'Junior Frontend & Next.js Developer',
  location: 'Open to Remote & On-Site Roles',
  email: 'fiseha.haileab@gmail.com',
  githubUrl: 'https://github.com/Rob140',
  // ✏️ Your Vercel profile URL:
  vercelUrl: 'https://vercel.com/haileab27',
  headline:
    'I build fast, accessible, responsive web apps with HTML, CSS, JavaScript, React, and Next.js.',
  bio: 'Self-taught frontend developer. I learn by shipping real projects: a live crypto dashboard with WebSockets and a full e-commerce storefront, both built with Next.js and deployed on Vercel.',
  quickFacts: [
    { label: 'Deployed apps', value: '2' },
    { label: 'Main stack', value: 'Next.js' },
    { label: 'Hosting', value: 'Vercel' },
    { label: 'Version control', value: 'Git' },
  ],
  skills: [
    {
      group: 'Core Web',
      items: [
        'Semantic HTML5',
        'Modern CSS (Grid, Flexbox)',
        'JavaScript (ES2023+, Async/Await, Array Methods)',
        'Responsive Mobile-First Design',
      ],
    },
    {
      group: 'React & Next.js',
      items: [
        'React Hooks (useState, useEffect, useReducer, useContext)',
        'Next.js App Router, Shared Layouts & Route Groups',
        'Dynamic ([id]) & Optional Catch-All ([[...slug]]) Routes',
        'URL-Based Search, Filter, Sort & Pagination (searchParams)',
        'Server Components, Client Components & Server Actions',
        'Caching (use cache) & On-Demand Revalidation',
        'Loading Skeletons, Suspense & Custom 404 / Error Pages',
        'Image, Font & Dynamic SEO Metadata Optimization',
      ],
    },
    {
      group: 'Tools & APIs',
      items: [
        'Tailwind CSS',
        'REST APIs, Parallel Fetch (Promise.all) & API Routes',
        'Real-Time WebSockets (Live Price Streams)',
        'Client State Persistence (localStorage)',
        'Git & GitHub Workflows',
        'Vercel Deployment',
      ],
    },
  ],
};

// 🚀 Your two deployed projects.
// ✏️ Paste the real URL from your Vercel dashboard (Project → Domains), e.g. 'https://nextshop-rob140.vercel.app'.
// While liveUrl is empty, the card shows "Live demo coming soon" instead of a broken link.
export const PORTFOLIO_PROJECTS = [
  {
    slug: 'crypto-pulse',
    title: 'CryptoPulse — Live Crypto Dashboard',
    tagline: 'Real-time crypto market dashboard with live WebSocket prices, coin detail pages, and a portfolio P&L tracker.',
    category: 'Real-Time Dashboard',
    year: '2026',
    accent: '#7c3aed',
    liveUrl: 'https://cryptodashboard-app.vercel.app/',
    repoUrl: 'https://github.com/Rob140/cryptodashboard',
    stack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'WebSockets', 'REST API', 'use cache'],
    highlights: [
      'Live price updates streamed from Binance WebSockets without reloading the page.',
      'Server-side data fetching with caching, revalidation and a fallback if the API is down.',
      'Portfolio page that calculates profit & loss from the user’s holdings.',
    ],
  },
  {
    slug: 'nextshop',
    title: 'NextShop — E-Commerce Storefront',
    tagline: 'Online store powered by the DummyJSON API with search, filters, sorting, pagination and a working cart.',
    category: 'E-Commerce',
    year: '2026',
    accent: '#2563eb',
    liveUrl: 'https://haileab-shop.vercel.app/',
    repoUrl: 'https://github.com/Rob140/nextshop',
    stack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'DummyJSON API', 'useReducer', 'useContext'],
    highlights: [
      'Search, filter, sort and pagination stored in the URL so every result page is shareable.',
      'Dynamic and catch-all routes for categories and product details, with loading and not-found pages.',
      'Shopping cart built with useReducer and shared across the app with useContext.',
    ],
  },
];

// 📚 Your self-taught learning journey (newest last).
export const LEARNING_JOURNEY = [
  {
    period: 'Step 1',
    title: 'HTML & CSS Foundations',
    text: 'Learned semantic HTML, Flexbox, Grid and responsive layouts by rebuilding real websites.',
  },
  {
    period: 'Step 2',
    title: 'JavaScript',
    text: 'DOM manipulation, events, arrays & objects, async/await and fetching data from REST APIs.',
  },
  {
    period: 'Step 3',
    title: 'React',
    text: 'Components, props, state, hooks, and managing shared state with useReducer and useContext.',
  },
  {
    period: 'Step 4',
    title: 'Next.js & Tailwind CSS',
    text: 'App Router, dynamic routing, Server Components, Server Actions, caching and SEO metadata.',
  },
  {
    period: 'Step 5',
    title: 'Shipping Real Projects',
    text: 'Built and deployed CryptoPulse and NextShop on Vercel using Git & GitHub workflows.',
  },
];

// 🤝 What you bring to a team.
export const TEAM_VALUES = [
  {
    icon: '⚡',
    title: 'I Ship Working Products',
    text: 'I don’t stop at tutorials — I build, debug and deploy complete apps that people can actually use.',
  },
  {
    icon: '📱',
    title: 'Responsive by Default',
    text: 'Every layout I build works on phones, tablets and desktops, and is usable with a keyboard.',
  },
  {
    icon: '🧠',
    title: 'Fast, Independent Learner',
    text: 'Being self-taught means I know how to read docs, research problems and solve them on my own.',
  },
  {
    icon: '🤝',
    title: 'Team-Ready Workflow',
    text: 'Comfortable with Git branches, commits, pull requests and taking feedback in code reviews.',
  },
];
