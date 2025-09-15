import {
  mobile,
  backend,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  threejs,
  logo,
  pricewise,
  freescribe,
  storygen,
  dashboard,
  crypto
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Full-Stack Developer",
    icon: mobile,
  },
  {
    title: "AI & Web Enthusiast",
    icon: backend,
  },
  {
    title: "Data Scientist",
    icon: web,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "React.js Developer",
    company_name: "PriceWise",
    icon: logo,
    iconBg: "#383E56",
    date: "Jan 2025 - Present",
    points: [
      "Developed a real-time price-tracking platform using Bright Data proxies to scrape Amazon product data with high accuracy.", 
      "Analyzed price histories to compute metrics like minimum, maximum, and average prices for informed purchasing decisions",
      "Implemented automated email alerts via Nodemailer, notifying users of price drops based on custom thresholds.",
      "Deployed on Vercel with MongoDB backend, ensuring scalable and efficient cron-based data update",
    ],
  },
  {
    title: "React Native Developer",
    company_name: "FreeScribe",
    icon: logo,
    iconBg: "#E6DEDD",
    date: "May 2025 - Present",
    points: [
      "Built a web application for real-time audio transcription and translation using Web Audio API and navigator.mediaDevices.",
      "Integrated Whisper AI (whisper-small.en) in a Web Worker for efficient transcription of audio chunks",
      "Enabled multilingual translation with NLLB-200 model, supporting 200+ languages with seamless updates",
      "Designed responsive UI with React and Tailwind CSS, providing real-time feedback on transcription progress.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Story Generator",
    icon: logo,
    iconBg: "#383E56",
    date: "Jul 2025 - Present",
    points: [
      "Developed a full-stack AI-powered platform for creating and playing interactive “Choose Your Own Adventure” stories.",
      "Implemented OpenAI GPT API to dynamically generate branching narratives based on user-provided themes",
      "Designed choice-driven gameplay flow, allowing players to influence story direction through multiple outcomes.",
      "Integrated MongoDB to store stories and sessions, with shareable links for easy collaboration and replays.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "PriceWise",
    description:
      "Welcome to PriceWise, a cutting-edge price-tracking application designed to empower savvy shoppers with real-time insights and unbeatable deals.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: pricewise,
    source_code_link: "https://github.com/LalitYangaldas/PriceWise",
  },
  {
    name: "FreeScribe",
    description:
      "FreeScribe is a web-based application that transcribes spoken audio into text and translates it into multiple languages in real-time.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "TailwindCSS",
        color: "green-text-gradient",
      },
      {
        name: "Xenova's Whisper",
        color: "pink-text-gradient",
      },
    ],
    image: freescribe,
    source_code_link: "https://github.com/LalitYangaldas/FreeScribe",
  },
  {
    name: "Story Generator",
    description:
      "Story Generator is a full-stack web application that lets users create and play interactive 'Choose Your Own Adventure' stories powered by AI.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Nodejs",
        color: "green-text-gradient",
      },
      {
        name: "MongoDB",
        color: "pink-text-gradient",
      },
    ],
    image: storygen,
    source_code_link: "https://github.com/LalitYangaldas/Story_Generator",
  },
  {
    name: " Breast Cancer Dashboard",
    description:
      "Breast Cancer Prediction and Visualization Dashboard – a comprehensive web application built to predict the likelihood of a breast tumor being benign or malignant based on various features",
    tags: [
      {
        name: "Prediciton Algotrithm",
        color: "blue-text-gradient",
      },
      {
        name: "Streamlit",
        color: "green-text-gradient",
      },
      {
        name: "Visualizations",
        color: "pink-text-gradient",
      },
    ],
    image: dashboard,
    source_code_link: "https://github.com/LalitYangaldas/Breast-Cancer-Prediction-and-Visualization-Dashboard",
  },
  {
    name: "Crypto App",
    description:
      "The Crypto Price App is a Streamlit-based web application that allows users to track and visualize cryptocurrency prices and related metrics in real-time",
    tags: [
      {
        name: "Real-Time Cryptocurrency Data",
        color: "blue-text-gradient",
      },
      {
        name: "Streamlit",
        color: "green-text-gradient",
      },
      {
        name: "Visualizations",
        color: "pink-text-gradient",
      },
    ],
    image: crypto,
    source_code_link: "https://github.com/LalitYangaldas/Crypto-Price-App",
  },
  {
    name: "Restaurant Dashboard",
    description:
      "A full-stack web application for managing restaurant data and analyzing order trends",
    tags: [
      {
        name: "Laravel 10 // PHP // SQLite",
        color: "blue-text-gradient",
      },
      {
        name: "React // Tailwind CSS",
        color: "green-text-gradient",
      },
      {
        name: "Visualizations",
        color: "pink-text-gradient",
      },
    ],
    image: crypto,
    source_code_link: "https://github.com/LalitYangaldas/Restaurant-Dashboard",
  },
];

export { services, technologies, experiences, testimonials, projects };

