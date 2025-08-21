const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Projects",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  // {
  //   name: "Testimonials",
  //   link: "#testimonials",
  // },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, suffix: "+", label: "Years of Coding Experience" },
  { value: 150, suffix: "+", label: "DSA Problems Solved" },
  { value: 10, suffix: "+", label: "Web Projects Completed" },
  { value: 95, suffix: "%", label: "Learning & Growth Consistency" },
];


const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/Laptop.jpg", // use a coding/laptop icon
    title: "Full-Stack Development",
    desc: "Building scalable web applications with React.js, Tailwind CSS, Node.js.",
  },
  {
    imgPath: "/images/robot-cat.webp", // use an AI/brain/robot icon
    title: "AI-Powered Solutions",
    desc: "Creating intelligent apps like AI Code Debugger & GPT-powered movie recommendation systems.",
  },
  {
    imgPath: "/images/rocket.jpg", // use a rocket/project management icon
    title: "Project Execution",
    desc: "Delivering end-to-end projects with clean UI, optimized backend, and on-time delivery.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "TailwindCss",
    modelPath: "/models/tailwind.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Nodejs",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  // {
  //   name: "Github",
  //   modelPath: "/models/github.glb",
  //   scale: 0.05,
  //   rotation: [0, 0, 0],
  // },
  // {
  //   name: "Project Manager",
  //   modelPath: "/models/git-svg-transformed.glb",
  //   scale: 0.05,
  //   rotation: [0, -Math.PI / 4, 0],
  // },
];

const expCards = [
  {
    review:
      "Built an AI-powered Code Debugger that supports multiple programming languages with real-time syntax highlighting and error fixing.",
    imgPath: "/images/project1.png",
    logoPath: "/images/robot-cat.webp",
    title: "AI Code Debugger",
    date: "2025",
    responsibilities: [
      "Developed using React.js, Tailwind CSS, and Vite for fast frontend performance.",
      "Integrated AI for debugging and fixing errors across multiple programming languages.",
      "Implemented real-time syntax highlighting and user-friendly UI.",
    ],
  },
  {
    review:
      "Created a Netflix GPT project that uses AI to recommend movies and shows with GPT-powered search.",
    imgPath: "/images/project3.png",
    logoPath: "/images/netflixlogo.jpg",
    title: "Netflix GPT",
    date: "2024",
    responsibilities: [
      "Built with React.js, Tailwind CSS, and integrated GPT-based recommendation system.",
      "Implemented search functionality with smart suggestions.",
      "Focused on clean UI/UX and performance optimization.",
    ],
  },
  {
    review:
      "Developed a productivity app 'Focus On Today' that helps users track daily goals with confetti-based motivation and progress visualization.",
    imgPath: "/images/project2.png",
    logoPath: "/images/focustoday.png",
    title: "Focus On Today – Daily Goals Tracker",
    date: "2024",
    responsibilities: [
      "Designed a clean and minimal UI using React.js and Tailwind CSS.",
      "Implemented goal tracking with real-time progress updates.",
      "Added confetti animations to motivate users on task completion.",
    ],
  },
 
];


const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
