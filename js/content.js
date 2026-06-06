/**
 * ============================================
 *  PORTFOLIO CONFIG — edit this file only
 * ============================================
 */

const PORTFOLIO = {
  meta: {
    name: "Rafi Fauzan Nugroho",
    title: "Full-Stack Developer & IOT Engineer",
    tagline: "Full-Stack Developer and IoT Engineer building scalable, connected solutions for industrial and enterprise environments.",
    email: "raffifauzann@gmail.com",
    phone: "087873259930",
    location: "Gunung Putri, Bogor Regency, Indonesia",
    year: new Date().getFullYear(),
    profileImage: "assets/profile.png",
    profileAlt: "Portrait of Rafi Fauzan Nugroho",
  },

  theme: {
    accent: "#0A66C2",
    accentHover: "#004182",
  },

  ui: {
    skipLink: "Skip to content",
    navAria: "Main navigation",
    openMenu: "Open menu",
    backToTop: "Back to top",
    themeDark: "Dark mode",
    themeLight: "Light mode",
    footerBuiltWith: "Built with HTML, CSS & JavaScript.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formNamePlaceholder: "Your full name",
    formMessagePlaceholder: "Tell me about your project...",
    carouselPrev: "Previous project",
    carouselNext: "Next project",
  },

  nav: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    greeting: "Hi, I'm",
    headline: "Rafi Fauzan Nugroho",
    subheadline: "Full-Stack Developer and IoT Engineer specializing in connected applications, data visualization, and intelligent software solutions for mining and enterprise operations.",
    cta: [
      { label: "View Projects", href: "#projects", variant: "primary" },
      { label: "Get in Touch", href: "#contact", variant: "secondary" },
    ],
    stats: [
      { value: "8+", label: "Years of Experience" },
      { value: "7", label: "Projects Delivered" }
      //{ value: "B.Sc.", label: "Information Systems" },
    ],
  },

  about: {
    title: "About Me",
    //subtitle: "Who I am",
    lead: "Full-Stack Developer and IoT Engineer based in Bogor, Indonesia, passionate about transforming industrial challenges into connected, intelligent, and data-driven software solutions.",
    paragraphs: [
      "I hold a Bachelor's degree in Information Systems from Gunadarma University (2013–2017). Since 2018, I have been working at Pamapersada Nusantara under CV Multimedia Wijaya, where I build AI models, data visualizations, and software solutions for mining and heavy-equipment operations.",
      "My expertise includes computer vision, data visualization, and full-stack development, with a strong focus on creating practical applications that enhance operational efficiency and safety in industrial environments.",
    ],
  },

  skills: {
    title: "Skills",
    //subtitle: "Technologies and tools from my professional toolkit",
    categories: [
{
name: "Full-Stack Development",
items: [
"HTML",
"CSS",
"Bootstrap",
"JavaScript",
"jQuery",
".NET Core",
"Node.js",
"CodeIgniter",
"REST API",
"Dashboard Development"
],
},
{
name: "AI, Data & Computer Vision",
items: [
"Python",
"Computer Vision",
"Machine Learning",
"Data Visualization",
"Image Processing",
"Fatigue Detection",
"Driver Behavior Analysis"
],
},
{
name: "IoT & Industrial Systems",
items: [
"Node-RED",
"MQTT",
"RFID Systems",
"Sensor Integration",
"Smart Refueling System",
"Real-Time Monitoring"
],
},
{
name: "Application, Database & Infrastructure",
items: [
"C#",
"Android Studio",
"Windows Forms",
"SQL",
"SQL Server",
"MySQL",
"MongoDB",
"Windows",
"Linux",
"Linux Scripting",
"Batch Scripting"
],
},
],
  },

  projects: {
    title: "Projects",
    //subtitle: "Explore my work — one product at a time",
    items: [
      {
        name: "Fatigue Detection",
        tagline: "Realtime safety intelligence.",
        description: "AI-powered system that detects operator fatigue in real time — helping prevent accidents in heavy equipment and mining environments.",
        image: "assets/projects/fatigue-detection.svg",
        tags: ["Python", "Computer Vision", "AI"],
        links: { demo: "#", github: "#" },
      },
      {
        name: "Driver Unsafe Behavior Detection",
        tagline: "Smarter fleet monitoring.",
        description: "Predicts unsafe driving behavior using video recording and AI analysis — built for fleet safety and compliance monitoring.",
        image: "assets/projects/driver-behavior.svg",
        tags: ["Python", "Computer Vision", "AI"],
        links: { demo: "#", github: "#" },
      },
      {
        name: "Tyre Detection",
        tagline: "Damage prediction on the go.",
        description: "Mobile application with an integrated AI model to predict tyre damage — combining Android development with computer vision.",
        image: "assets/projects/tyre-detection.svg",
        tags: ["Android", "Computer Vision", "AI"],
        links: { demo: "#", github: "#" },
      },
      {
        name: "Smart Refueling",
        tagline: "Desktop control, simplified.",
        description: "Windows desktop application for managing and monitoring smart refueling operations with an intuitive operator interface.",
        image: "assets/projects/smart-refueling.svg",
        tags: ["C#", "Windows Forms", "Desktop"],
        links: { demo: "#", github: "#" },
      },
      {
        name: "RFID System",
        tagline: "Track. Identify. Operate.",
        description: "RFID-based tracking and identification system designed for operational workflows and asset management in the field.",
        image: "assets/projects/rfid-system.svg",
        tags: ["IoT", "MQTT", "API"],
        links: { demo: "#", github: "#" },
      },
      {
        name: "Geographic Information System",
        tagline: "Spatial data, visualized.",
        description: "Web-based GIS platform for spatial data management, mapping, and visualization across operational territories.",
        image: "assets/projects/gis-web.svg",
        tags: ["Web Apps", "JavaScript", "SQL"],
        links: { demo: "#", github: "#" },
      },
      {
        name: "Computer Hardware Recognition",
        tagline: "Learn hardware visually.",
        description: "Educational mobile app that helps users learn and identify computer hardware components through interactive recognition.",
        image: "assets/projects/hardware-recognition.svg",
        tags: ["Android", "Mobile Apps"],
        links: { demo: "#", github: "#" },
      },
    ],
  },

  experience: {
    title: "Experience",
    //subtitle: "My professional journey",
    items: [
      {
        role: "Full-Stack Developer & IOT Engineer",
        company: "Pamapersada Nusantara — CV Multimedia Wijaya",
        period: "2018 — Present",
        description: "Develop AI models, data visualizations, and software solutions including fatigue detection, driver behavior analysis, tyre detection, RFID systems, and smart refueling applications for mining operations.",
      },
      {
        role: "Web Developer",
        company: "IT Consultant Company",
        period: "2017 — 2018",
        description: "Built and maintained web applications for consulting clients using modern web technologies and database-driven architectures.",
      },
      {
        role: "Assistant Laboratory — Information System",
        company: "Gunadarma University",
        period: "2015 — 2016",
        description: "Served as lab instructor, assisting students with information systems coursework, practical exercises, and laboratory sessions.",
      },
    ],
  },

  achievements: {
    title: "Achievements",
    subtitle: "Certifications, events & continuous learning",
    items: [
      {
        title: "Artificial Intelligence Summit",
        year: "2020",
        description: "Attended AI Summit online event.",
        image: "assets/achievements/ai-summit-2020.svg",
      },
      {
        title: "AWS Summit",
        year: "2020",
        description: "Participated in AWS Summit online event.",
        image: "assets/achievements/aws-summit-2020.svg",
      },
      {
        title: "AWS Cloud Platform Workshop",
        year: "2020",
        description: "AWS Cloud Platform workshop with AWS team Singapore.",
        image: "assets/achievements/aws-workshop-2020.svg",
      },
      {
        title: "Google Cloud Platform Workshop",
        year: "2019",
        description: "GCP workshop with Avalon team.",
        image: "assets/achievements/gcp-workshop-2019.svg",
      },
      {
        title: "Hackathon PT PP",
        year: "2019",
        description: "Participated in Hackathon event at PT PP.",
        image: "assets/achievements/hackathon-2019.svg",
      },
      {
        title: "Client & Server Training",
        year: "2018",
        description: "Client and Server training at BBPLK Bekasi.",
        image: "assets/achievements/bbplk-training-2018.svg",
      },
      {
        title: "Web Development Course",
        year: "2017",
        description: "Web course at Webhozz Kalimalang.",
        image: "assets/achievements/webhozz-2017.svg",
      },
    ],
  },

  contact: {
    title: "Contact Me",
    //subtitle: "Interested in AI, data, or software development? I'd love to hear from you.",
    socials: [
      { name: "Email", url: "mailto:raffifauzann@gmail.com", icon: "@" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/rafi-fauzan-nugroho", icon: "in" },
    ],
    form: {
      enabled: true,
      submitLabel: "Send Message",
      successMessage: "Thank you! Your message has been sent (simulation).",
    },
  },
};
