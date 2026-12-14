const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Education",
    link: "#education",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  /*{
    name: "Testimonials",
    link: "#testimonials",
  },*/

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
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 5, suffix: "+", label: "Satisfied Clients" },
  { value: 15, suffix: "+", label: "Completed Projects" },
  { value: 90, suffix: "%", label: "Client Retention Rate" },
];

const projects = [

  {
    id: 1,
    title: "GuestClic – Smart Hospitality Platform",
    imgPath: "/images/project4.webp",
    imgWidth: 737,
    imgHeight: 622,
    description: "An AI-powered SaaS hospitality platform that transforms the hotel guest experience through QR-based access to services without requiring an application download. Guests can submit requests, place orders, contact reception, and receive assistance, while hotel administrators manage operations, guests, and performance through a centralized dashboard.",
    link: "https://github.com/",
    backgroundColor: "bg-[#E5F0FF]",
    iconLists: [
      "/images/logos/react.webp",
      "/images/logos/node.webp",
      "/images/logos/mongodb.webp",
      "/images/logos/docker.webp",
      "/images/logos/git.svg",
    ],
  },

  {
    id: 2,
    title: "Time and Employee Management Application",
    imgPath: "/images/project1.webp",
    imgWidth: 448,
    imgHeight: 378,
    description: "An application that allows employees to clock in and out, manage their schedules, and submit complaints, while enabling employers to monitor attendance, track performance, and oversee workforce activities.",
    link: "https://github.com/",
    backgroundColor: "bg-[#C0EAFF]",
    iconLists: [
      "/images/logos/react.webp",
      "/images/logos/django.svg",
      "/images/logos/Postgre.webp",
      "/images/logos/git.svg",
      "/images/logos/docker.webp",
    ],
  },
  {
    id: 3,
    title: "Protection Agency Consultation booking App",
    imgPath: "/images/project3.webp",
    imgWidth: 413,
    imgHeight: 323,
    description: "",
    link: "https://github.com/",
    backgroundColor: "image-wrapper bg-[#2A5172]",
    iconLists: [
      "/images/logos/react.webp",
      "/images/logos/node.webp",
      "/images/logos/git.svg",
    ],
  }
]

const logoIconsList1 = [
  {
    iconName: "SiReact",
    name: "React Native",
  },
  {
    iconName: "SiNextdotjs",
    name: "Next.js",
  },
  {
    iconName: "SiVuedotjs",
    name: "Vue.js",
  },
  {
    iconName: "SiAngular",
    name: "Angular",
  },
  {
    iconName: "SiSymfony",
    name: "Symfony",
  },
  {
    iconName: "SiDjango",
    name: "Django",
  },
  {
    iconName: "SiLaravel",
    name: "Laravel",
  },
  {
    iconName: "Si.NET",
    name: ".NET",
  },
  {
    iconName: "SiJavascript",
    name: "JavaScript",
  },
  {
    iconName: "SiTypescript",
    name: "TypeScript",
  },
  {
    iconName: "SiHtml5",
    name: "HTML5",
  },
  {
    iconName: "SiCss3",
    name: "CSS3",
  },
  {
    iconName: "SiTailwindcss",
    name: "Tailwind CSS",
  },
  {
    iconName: "SiNpm",
    name: "npm",
  }
];

const logoIconsList2 = [
  {
    iconName: "SiNodedotjs",
    name: "Node.js",
  },
  {
    iconName: "SiKubernetes",
    name: "Kubernetes",
  },
  {
    iconName: "SiExpress",
    name: "Express.js",
  },
  {
    iconName: "SiMongodb",
    name: "MongoDB",
  },
  {
    iconName: "SiMysql",
    name: "MySQL",
  },
  {
    iconName: "SiPostgresql",
    name: "PostgreSQL",
  },
  {
    iconName: "SiPython",
    name: "Python",
  },
  {
    iconName: "SiGit",
    name: "Git",
  },
  {
    iconName: "SiDocker",
    name: "Docker",
  },
  {
    iconName: "SiJenkins",
    name: "Jenkins",
  },
  {
    iconName: "SiSonarqube",
    name: "SonarQube",
  },
  {
    iconName: "SiPrometheus",
    name: "Prometheus",
  },
  {
    iconName: "SiGrafana",
    name: "Grafana",
  },
  {
    iconName: "SiJira",
    name: "Jira",
  },
  {
    iconName: "SiFigma",
    name: "Figma",
  },
  {
    iconName: "SiTypescript",
    name: "TypeScript",
  },
  {
    iconName: "SiJavascript",
    name: "JavaScript",
  },
  {
    iconName: "SiHtml5",
    name: "HTML5",
  },
  {
    iconName: "SiCss3",
    name: "CSS3",
  },
  {
    iconName: "SiTailwindcss",
    name: "Tailwind CSS",
  },
  {
    iconName: "SiDjango",
    name: "Django",
  },
  {
    iconName: "SiQuarkus",
    name: "Quarkus",
  },
  {
    iconName: "SiNetcore",
    name: ".NET",
  },
  {
    iconName: "SiSpringboot",
    name: "Springboot",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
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

export type TechStackIcon = {
  name: string;
  modelPath: string;
  scale: number;
  rotation: [number, number, number];
};

const techStackIcons: TechStackIcon[] = [
  {
    name: "Frontend Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Devops Engineer",
    modelPath: "/models/infinity-loop.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const CV = "https://drive.google.com/file/d/1LdIAir7wbXgRlU8h3SPNigz67ohpNNXB/view?usp=sharing"

const expCards = [
  {
    review: "Mohamed demonstrated strong full-stack development skills and a proactive approach to problem-solving, contributing to the development of an AI-powered hospitality platform that streamlines hotel operations and enhances the guest experience.",
    imgPath: "/images/logos/work/ipact.png",
    imgWidth: 71,
    imgHeight: 40,
    logoPath: "/images/logos/work/ip.png",
    logoWidth: 50,
    logoHeight: 50,
    title: "Full-Stack Developer Intern, IPACT Consult",
    date: "February 2026 - August 2026",
    responsibilities: [
      "Developed GuestClic, a QR-based SaaS hospitality platform enabling guests to access hotel services, submit requests, and interact with hotel staff without installing an application.",
      "Designed and implemented responsive frontend interfaces and RESTful APIs using React, Node.js, and Express, supported by MongoDB.",
      "Integrated AI-powered features using Gemini, Groq, and Ollama, implementing a Retrieval-Augmented Generation (RAG) approach to enhance guest interactions.",
      "Implemented authentication, role-based access control (RBAC), and real-time communication using JWT and Socket.IO.",
      "Collaborated within an Agile/Scrum team to design, develop, and deliver platform features across guest-facing and administrative applications."
    ],
    skills: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
      "Socket.IO",
      "JWT",
      "AI Integration",
      "RAG",
      "Git",
      "Agile/Scrum"
    ]
  },
  {
    review: "Mohamed brought creativity and technical expertise to the team, significantly improving our frontend performance. His work has been invaluable in delivering faster experiences.",
    imgPath: "/images/logos/work/3sspring.png",
    imgWidth: 160,
    imgHeight: 40,
    logoPath: "/images/logos/work/3s.png",
    logoWidth: 50,
    logoHeight: 50,
    title: "Intern, 3SSpring Tunisia",
    date: "July 2025 - August 2025",
    responsibilities: [
      "Developed a clock-in web application with a React frontend to improve employee time tracking and management efficiency.",
      "Designed and implemented responsive user interfaces following modern UI/UX principles.",
      "Collaborated on integrating the frontend with backend services to ensure smooth data flow and functionality.",
    ],
    skills: ["React", "Django", "PostgreSQL", "TypeScript", "Git", "Docker", "Figma"]
  },
  {
    review: "Mohamed contributions to the web application has been outstanding. He approaches challenges with a problem-solving mindset.",
    imgPath: "/images/logos/work/soretrak.png",
    imgWidth: 85,
    imgHeight: 77,
    logoPath: "/images/logos/work/sor.png",
    logoWidth: 50,
    logoHeight: 50,
    title: "Intern, SORETRAK Tunisia",
    date: "July 2024 - August 2024",
    responsibilities: [
      "Developed a web-based platform for route planning and resource tracking, improving productivity through faster and more accurate operations.",
      "Designed and implemented backend architecture with optimized SQL queries for enhanced performance.",
      "Built and maintained interactive user interfaces to ensure a seamless user experience.",
    ],
    skills: ["SQL", "Quarkus", "Vue.js", "Git", "Docker"]
  },
  {
    review: "Mohamed work on the mobile app brought a high level of quality and efficiency. He delivered a solution that enhanced our mobile experience & meet our product goals.",
    imgPath: "/images/logos/work/euro.png",
    imgWidth: 160,
    imgHeight: 40,
    logoPath: "/images/logos/work/etc.png",
    logoWidth: 50,
    logoHeight: 50,
    title: "Intern, Euro Tech Conseil Tunisia",
    date: "February 2023 - June 2023",
    responsibilities: [
      "Completed a thesis project developing and integrating a machine learning model for text detection within a mobile application.",
      "Applied both fundamental principles and advanced techniques of machine learning to improve model accuracy.",
      "Designed and implemented mobile application features to integrate and showcase the ML model effectively.",
    ],
    skills: ["Machine Learning", "Python", "Java", "Appwrite", "Android Studio", "Git", "Docker"]
  },
];

const education = [
  {
    title: "Master’s degree in software engineering",
    date: "September 2023 - present",
    imgPath: "/images/logos/ed/esprit.png",
    imgWidth: 50,
    imgHeight: 50,
    school: "Private Higher School of Engineering and Technology - ESPRIT",
    description: "Advancing my expertise in software engineering with a strong focus on scalable systems design, agile development, and real-world application of modern technologies."
  },
  {
    title: "Bachelor's degree in computer systems engineering (IOT / Embedded systems)",
    date: "September 2020- June 2023",
    imgPath: "/images/logos/ed/issat.png",
    imgWidth: 50,
    imgHeight: 50,
    school: "Higher Institute of Applied Sciences and Technology of Kairouan.",
    description: "learned the basics of computer systems engineering and its applications in the real world."
  }
]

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
    name: "Github",
    imgPath: "/images/git.png",
    link: "https://github.com/Jotakea",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    link: "https://www.linkedin.com/in/mohamed-nacer-adhoum-72532b206/",
  },
];

export {
  words,
  projects,
  abilities,
  education,
  logoIconsList1,
  logoIconsList2,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
  CV
};
