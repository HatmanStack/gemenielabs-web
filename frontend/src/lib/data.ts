import materialBrief from '$lib/assets/projects/materialbrief.svg';
import warmDegrees from '$lib/assets/projects/warmdegrees.svg';
import ragStack from '$lib/assets/projects/ragstack.jpg';
import localNano from '$lib/assets/projects/local_nano.jpg';

export const seo = {
  siteUrl: 'https://gemenielabs.hatstack.fun',
  title: 'Gemenie Labs | Applied AI software',
  description: 'Gemenie Labs is an independent software studio building applied AI products: Material Brief, WarmDegrees, RAGStack and Local Nano.',
  image: '/og-image.jpg',
  twitterHandle: '@HatmanStack',
};

export const company = {
  name: 'Gemenie Labs',
  tagline: 'Applied AI software from an independent studio',
  headline: 'Applied AI software from an independent studio.',
  about: ['Gemenie Labs designs, builds and operates its own products across web, mobile, cloud and the browser. The work spans full-stack applications, cross-platform mobile apps, serverless infrastructure on AWS, and AI systems from on-device models to retrieval and agents.'],
  portfolioUrl: 'https://portfolio.hatstack.fun',
};

export const links = [
  { name: 'GitHub', url: 'https://github.com/HatmanStack' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/christopher-galliart-gemenie-labs' },
  { name: 'Twitter', url: 'https://twitter.com/HatmanStack' },
  { name: 'YouTube', url: 'https://www.youtube.com/@gemenielabs' },
  { name: 'Hugging Face', url: 'https://huggingface.co/Hatman' },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  image: string;
  note?: string;
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    name: 'Material Brief',
    kind: 'Email and web app',
    description: 'A morning email covering what changed overnight for the stocks you hold. Each ticker has its own model, fitted to that stock’s history, which reads the full coverage and predicts how the price will move. Every prediction is graded in public.',
    image: materialBrief,
    links: [{ label: 'Visit materialbrief.com', url: 'https://materialbrief.com' }],
  },
  {
    name: 'WarmDegrees',
    kind: 'In development',
    description: 'An autonomous agent that works toward your professional goals. It plans the steps and handles LinkedIn interactions for you, in your voice and under your direction. You keep as much or as little control as you want, from approving every step to letting it run.',
    image: warmDegrees,
    links: [{ label: 'Visit warmdegrees.com', url: 'https://warmdegrees.com' }],
  },
  {
    name: 'RAGStack',
    kind: 'Open source, runs on AWS',
    description: 'Multimodal search and chat over private documents, images, audio and video, with sources cited. It deploys into your own AWS account, scales to zero when idle, and comes with a chat agent you can embed in any site.',
    image: ragStack,
    note: 'Guest login for the demo: guest@hatstack.fun, password Guest@123',
    links: [
      { label: 'Try the demo', url: 'https://dhrmkxyt1t9pb.cloudfront.net/' },
      { label: 'View the source', url: 'https://github.com/HatmanStack/RAGStack-Lambda' },
    ],
  },
  {
    name: 'Local Nano',
    kind: 'Chrome extension, open source',
    description: 'A browser assistant that runs entirely on-device. It rewrites selected text in place and answers questions about the current page, using WebGPU, with no data leaving the machine.',
    image: localNano,
    links: [
      { label: 'Add to Chrome', url: 'https://chromewebstore.google.com/detail/local-nano/ilcmgldolaplehcdgmbgofkbenlmekpe' },
      { label: 'View the source', url: 'https://github.com/HatmanStack/local-nano' },
    ],
  },
];
