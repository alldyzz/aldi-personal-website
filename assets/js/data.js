// Centralized Data Store for Aldi Firmansyah Ibrahim's Portfolio

const portfolioData = {
  personal: {
    name: "Aldi Firmansyah Ibrahim",
    shortName: "Aldi",
    monogram: "AFI",
    title: "Software Engineer & Tech Professional",
    subtitleRole: ["Software Engineer", "Full-Stack Developer", "Automation & Logistics Specialist", "Tech Problem Solver"],
    headline: "Crafting scalable, high-performance digital experiences with precision and speed.",
    bio: "Software Engineer specializing in modern JavaScript, React, and automated operational logistics. Passionate about bridging the gap between analytical data handling and clean, intuitive UI engineering to deliver impactful software solutions.",
    location: "Indonesia",
    email: "aldifirmansyah.ibrahim@gmail.com",
    availableForWork: true,
    statusText: "Available for Opportunities",
    systemStatus: "Ready to Build",
    socialLinks: {
      github: "https://github.com/alldyzz",
      linkedin: "https://www.linkedin.com/in/aldi-firmansyah",
      email: "mailto:aldifirmansyah.ibrahim@gmail.com",
      whatsapp: "https://wa.me/6281234567890"
    },
    images: {
      avatar: "me/foto-penulis.png.jpeg",
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIIEpiYiuzXcOXbUjlmQaYSI-WjXfAfC9ZQKpwwnRIdInTVuaiRXcidlYEEvejbrpswR6ZUUvznPGh01ISBbjTAGb7WgjTMDnJ6Gw-_fbuDrc7jbw9x3U3ZVB4DiqyS3RKwsddJ4F3Me6OkIR8ZR5rdng5HRh9osuVtG21rBAmqqlOgmn1HSPAR4iIEgfOXn6BxG8697TuKwGyDjosbSLJDOqFPkyeSXIMakUGLq78-4E5AHyFCooI"
    },
    stats: [
      { label: "Years Experience", value: "3+", icon: "schedule" },
      { label: "Projects Completed", value: "20+", icon: "task_alt" },
      { label: "Efficiency Boost", value: "40%", icon: "trending_up" },
      { label: "Hours Saved / Wk", value: "15+", icon: "bolt" }
    ]
  },

  skills: [
    {
      category: "Frontend Engineering",
      icon: "web",
      description: "Crafting reactive, pixel-perfect, and accessible user interfaces with modern frameworks.",
      color: "primary",
      skills: [
        { name: "React.js", level: "Advanced", icon: "code" },
        { name: "Next.js", level: "Advanced", icon: "layers" },
        { name: "Tailwind CSS", level: "Expert", icon: "palette" },
        { name: "JavaScript (ES6+)", level: "Expert", icon: "javascript" },
        { name: "TypeScript", level: "Intermediate", icon: "data_object" },
        { name: "HTML5 / Modern CSS", level: "Expert", icon: "html" },
        { name: "Responsive UI/UX", level: "Advanced", icon: "devices" }
      ]
    },
    {
      category: "Data & Logistics",
      icon: "auto_graph",
      description: "Automating workflows, data parsing, process optimization, and inventory analytics.",
      color: "secondary",
      skills: [
        { name: "Advanced Excel / Sheets", level: "Expert", icon: "table_view" },
        { name: "Workflow Automation", level: "Advanced", icon: "alt_route" },
        { name: "Data Modeling", level: "Advanced", icon: "hub" },
        { name: "Operational Logistics", level: "Expert", icon: "local_shipping" },
        { name: "Process Optimization", level: "Advanced", icon: "speed" }
      ]
    },
    {
      category: "Backend & Systems",
      icon: "dns",
      description: "Developing resilient REST APIs, data pipelines, authentication, and secure servers.",
      color: "tertiary",
      skills: [
        { name: "Node.js & Express", level: "Intermediate", icon: "storage" },
        { name: "RESTful APIs", level: "Advanced", icon: "api" },
        { name: "MySQL / PostgreSQL", level: "Intermediate", icon: "database" },
        { name: "JWT Auth & Security", level: "Intermediate", icon: "security" },
        { name: "Python Scripting", level: "Intermediate", icon: "terminal" }
      ]
    },
    {
      category: "Tools & DevOps",
      icon: "construction",
      description: "Version control, containerization, continuous integration, and modern development tooling.",
      color: "primary",
      skills: [
        { name: "Git & GitHub", level: "Advanced", icon: "commit" },
        { name: "Docker Basics", level: "Intermediate", icon: "deployed_code" },
        { name: "Postman & API Testing", level: "Advanced", icon: "network_check" },
        { name: "Vercel / Netlify", level: "Advanced", icon: "cloud_done" },
        { name: "IT Support & System Config", level: "Advanced", icon: "settings_suggest" }
      ]
    }
  ],

  experiences: [
    {
      id: "exp-1",
      role: "Software & Operations Automation Engineer",
      company: "Logistics & Tech Solutions",
      location: "Jakarta / Remote",
      period: "2023 - PRESENT",
      type: "Full-time",
      badge: "Current",
      highlights: [
        "Architected and deployed internal operational dashboards using React and Tailwind, decreasing shipment data retrieval time by 40%.",
        "Engineered automated spreadsheet synchronization scripts connecting warehouse inventories to real-time tracking portals.",
        "Collaborated with cross-functional teams to streamline daily operational logistics and reduce manual reporting errors to under 1%."
      ],
      tags: ["React.js", "JavaScript", "Automation", "REST APIs", "Tailwind CSS"]
    },
    {
      id: "exp-2",
      role: "Frontend Developer & System Support",
      company: "Digital Synergy Lab",
      location: "Indonesia",
      period: "2022 - 2023",
      type: "Full-time",
      badge: "Completed",
      highlights: [
        "Developed responsive web interfaces for enterprise clients, enhancing cross-browser compatibility and load speeds by 35%.",
        "Integrated third-party APIs for payment gateways, user authentication, and live notifications.",
        "Provided technical support, troubleshooting hardware/software configurations and optimizing internal IT infrastructure."
      ],
      tags: ["JavaScript", "HTML/CSS", "API Integration", "IT Support", "Git"]
    },
    {
      id: "exp-3",
      role: "Junior Web Developer & IT Freelancer",
      company: "Independent Consultant",
      location: "Remote",
      period: "2021 - 2022",
      type: "Freelance",
      badge: "Freelance",
      highlights: [
        "Built landing pages, portfolio sites, and e-commerce storefronts tailored to SME business requirements.",
        "Automated data migration pipelines between legacy databases and modern cloud systems.",
        "Delivered end-to-end client satisfaction with 100% on-time project completions."
      ],
      tags: ["React", "UI/UX Design", "Excel Automation", "WordPress", "SEO"]
    }
  ],

  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Computer Science / Information Technology",
      institution: "Universitas / Institute of Technology",
      location: "Indonesia",
      period: "2019 - 2023",
      grade: "GPA: 3.8 / 4.0",
      description: "Specialized in Software Engineering, Database Systems, Web Technologies, and Algorithms. Active participant in coding competitions and technical student organizations.",
      courses: ["Data Structures & Algorithms", "Web Engineering", "Database Systems", "Software Architecture", "Operating Systems"]
    },
    {
      id: "edu-2",
      degree: "Senior High School / Vocational Tech Diploma",
      institution: "Science & Technology Track",
      location: "Indonesia",
      period: "2016 - 2019",
      grade: "Graduated with Honors",
      description: "Focused on Mathematics, Computer Science fundamentals, and Applied Information Systems.",
      courses: ["Advanced Mathematics", "Physics", "Computer Fundamentals", "Programming Basics"]
    }
  ],

  projects: [
    {
      id: "proj-1",
      title: "Logistics Dashboard Pro",
      category: "Full-Stack",
      year: "2024",
      featured: true,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdlJKMXfY9W4Nguxp0e5izYbsuBbZ9vuEiApdgVXPJq42FyOs4N7_pVeuNF66NOyZaLC4EfMrBqoklggBIClGssk9WuihqieSSqo-uCalGggcsuscd_eNI92CLrWP3u1EPTgAoOVefZOEnmApkcuWKTp8TE4qG6ZOwU9p5g5QmqTNaNViTo1Vo8PLMiaSXcqcasSfxk5TXl3K_2nFmYs6HQCvQ52-N-1LqwAURvjiBhzXgD__wmZk7",
      description: "A comprehensive internal tool designed to streamline supply chain operations, reducing manual data entry overhead and providing real-time visibility into logistical bottlenecks.",
      longDescription: "Logistics Dashboard Pro was built to solve critical bottlenecks in cargo dispatch and freight tracking. It features live inventory metrics, automatic status notifications, interactive chart visualizations, and role-based permissions.",
      impact: "40% performance boost in data retrieval & report generation",
      tags: ["React", "Tailwind CSS", "Node.js", "Chart.js", "REST API"],
      links: {
        github: "https://github.com/alldyzz/logistics-dashboard-pro",
        live: "https://alldyzz.github.io/logistics-dashboard-pro"
      }
    },
    {
      id: "proj-2",
      title: "Automated Workflow Engine",
      category: "Automation & Logistics",
      year: "2024",
      featured: true,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAGPawUyO7B6zd9NmVr15DQCz4TkodDuyaokwqHZ16skam9sqKgtU6kfODYFebImfsPOO5iOYx8hsqQHQ-mSOmLvKqxCT9h3osMuFYWjANIOG3yLXYsivgkVRQgeFBi8dy4TFGOrCflTn0HxdFPfeqpQO39d76D-Gqj47NonucN3aJIhTidCs90GRcU-yNiXQkohzUD7nekhYzjico-1DFip5mSP7LTDernnXNIPeebBzBmk7_fN9w",
      description: "Engineered a custom automation layer that integrates disparate administrative systems, allowing for seamless data sync and automated reporting generation.",
      longDescription: "Eliminates repetitive data re-entry across logistics spreadsheets, cloud storage, and CRM portals. Features scheduled cron jobs, webhook listeners, and instant error alerts.",
      impact: "Saved 15+ hours/week in manual operational tasks",
      tags: ["JavaScript", "Node.js", "APIs", "Excel Scripts", "Automation"],
      links: {
        github: "https://github.com/alldyzz/workflow-engine",
        live: "https://alldyzz.github.io/workflow-engine"
      }
    },
    {
      id: "proj-3",
      title: "Modern Developer Portfolio",
      category: "Frontend",
      year: "2024",
      featured: true,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSjYTNw_S4VFKHh-OGgbd_XVgxA8v6Nx-S_RTbGu90IyXipFLVx4qPjkwSf71EaD35yQpFHaQ53-ou5ebsMjWAMAyNeiUn5pWCdaPAiR-1Ov00dGhPPcvjRT_F2slfOeO4RP_Jc0BtGxQ11pt7SuQdzFJwP5ZXSZi4EDxVvywr5xJAHVSc46dGOOFOshc58IwrbKxzOrw6vjAQLlFqSARzjfIRIsjIKAFCiwq17oRi_ogYYylyskq8",
      description: "A fast, sleek developer portfolio with dark/light themes, client-side routing, glassmorphism design tokens, and interactive project showcases.",
      longDescription: "Crafted with modern responsive design principles, custom design tokens, smooth transitions, and modular JavaScript architecture. Inspired by leading tech aesthetics.",
      impact: "100 Lighthouse Performance & Accessibility Score",
      tags: ["JavaScript", "Tailwind CSS", "Glassmorphism", "SPA Router", "Responsive"],
      links: {
        github: "https://github.com/alldyzz/aldi-personal-website",
        live: "#"
      }
    },
    {
      id: "proj-4",
      title: "Real-Time Fleet & Dispatch Tracker",
      category: "Full-Stack",
      year: "2023",
      featured: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdlJKMXfY9W4Nguxp0e5izYbsuBbZ9vuEiApdgVXPJq42FyOs4N7_pVeuNF66NOyZaLC4EfMrBqoklggBIClGssk9WuihqieSSqo-uCalGggcsuscd_eNI92CLrWP3u1EPTgAoOVefZOEnmApkcuWKTp8TE4qG6ZOwU9p5g5QmqTNaNViTo1Vo8PLMiaSXcqcasSfxk5TXl3K_2nFmYs6HQCvQ52-N-1LqwAURvjiBhzXgD__wmZk7",
      description: "Interactive mapping and telemetry dashboard displaying courier movements, live temperature logs, and delivery status updates.",
      longDescription: "Utilizes WebSocket connections to render real-time vehicle coordinates on interactive Leaflet maps with custom geofencing alerts.",
      impact: "Zero latency update frequency across 100+ active drivers",
      tags: ["React", "Leaflet", "WebSockets", "Node.js", "Express"],
      links: {
        github: "https://github.com/alldyzz/fleet-tracker",
        live: "https://alldyzz.github.io/fleet-tracker"
      }
    },
    {
      id: "proj-5",
      title: "Warehouse Inventory & SKU Manager",
      category: "Automation & Logistics",
      year: "2023",
      featured: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAGPawUyO7B6zd9NmVr15DQCz4TkodDuyaokwqHZ16skam9sqKgtU6kfODYFebImfsPOO5iOYx8hsqQHQ-mSOmLvKqxCT9h3osMuFYWjANIOG3yLXYsivgkVRQgeFBi8dy4TFGOrCflTn0HxdFPfeqpQO39d76D-Gqj47NonucN3aJIhTidCs90GRcU-yNiXQkohzUD7nekhYzjico-1DFip5mSP7LTDernnXNIPeebBzBmk7_fN9w",
      description: "Barcode scanner integration and SKU batch management system with low-stock warnings and CSV bulk export.",
      longDescription: "Allows warehouse staff to quickly audit incoming and outgoing shipments using mobile barcode scanning and instant database validation.",
      impact: "Reduced inventory audit discrepancy from 8% to 0.2%",
      tags: ["JavaScript", "MySQL", "Tailwind CSS", "REST APIs", "CSV Parser"],
      links: {
        github: "https://github.com/alldyzz/inventory-sku-manager",
        live: "https://alldyzz.github.io/inventory-sku-manager"
      }
    },
    {
      id: "proj-6",
      title: "Secure Auth & API Gateway Microservice",
      category: "Backend",
      year: "2023",
      featured: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSjYTNw_S4VFKHh-OGgbd_XVgxA8v6Nx-S_RTbGu90IyXipFLVx4qPjkwSf71EaD35yQpFHaQ53-ou5ebsMjWAMAyNeiUn5pWCdaPAiR-1Ov00dGhPPcvjRT_F2slfOeO4RP_Jc0BtGxQ11pt7SuQdzFJwP5ZXSZi4EDxVvywr5xJAHVSc46dGOOFOshc58IwrbKxzOrw6vjAQLlFqSARzjfIRIsjIKAFCiwq17oRi_ogYYylyskq8",
      description: "A secure authentication service featuring JWT tokens, rate limiting, role-based access control, and bcrypt password hashing.",
      longDescription: "Designed as a modular authentication layer for microservice architectures, handling user registration, refresh token rotation, and email verification.",
      impact: "Resilient security posture protecting 10,000+ API requests daily",
      tags: ["Node.js", "Express", "JWT", "Redis", "Security"],
      links: {
        github: "https://github.com/alldyzz/auth-gateway-service",
        live: "https://alldyzz.github.io/auth-gateway-service"
      }
    }
  ]
};

// Export for module or global use
if (typeof window !== 'undefined') {
  window.portfolioData = portfolioData;
}
