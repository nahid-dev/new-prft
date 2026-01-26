export const socialIconList = [
  {
    logo: "/logo/linkedin.png",
    href: "https://www.linkedin.com/in/md-abdul-khalek-dev/",
  },
  {
    logo: "/logo/facebook.png",
    href: "https://www.facebook.com/profile.php?id=100007464525154",
  },
  {
    logo: "/logo/github.png",
    href: "https://github.com/nahid-dev",
  },
];
export const projects = [
  {
    id: 1,
    name: "Doc House",
    tag: "Easy doctor appointment booking system.",
    technology: ["React.js", "TailwindCSS", "Node.js", "MongoDB", "Firebase"],
    image: "/images/projects/doc-house.png",
  },
  {
    id: 2,
    name: "Traditional Food",
    tag: "Traditional Japanese Food Site",
    technology: ["React.js", "TailwindCSS", "Daisy UI", "Figma"],
    image: "/images/projects/trad-food.png",
  },
  {
    id: 3,
    name: "LEGO Toys",
    tag: "LEGO Toys- An E-commerce website",
    technology: ["React.js", "Figma", "Node.js", "Express.js", "MongoDB"],
    image: "/images/projects/lego-macbook.png",
  },
  {
    id: 4,
    name: "Movix",
    tag: "Latest movies with IMDB rating",
    technology: ["React.js", "Figma", "Redux", "CSS variable"],
    image: "/images/projects/movie.png",
  },
];

export const projectDetails = [
  {
    id: 1,
    name: "Doc House",
    tag: "Hospital Management & Doctor Booking System",
    overview:
      "Doc House is a comprehensive hospital management and doctor appointment booking system. It offers patients a streamlined experience to explore services, view expert doctors, check hospital hours, and schedule appointments with ease. The platform is designed with user-friendliness and responsiveness in mind, ensuring seamless access across devices.",
    description:
      "A modern web application for hospital services and doctor appointment booking. Patients can view service details, read testimonials, discover expert doctors, and contact the medical center directly. Designed to improve accessibility and efficiency for both patients and medical staff.",
    features: [
      "Doctor appointment booking system",
      "Service listing with categorized tabs",
      "Testimonial carousel for patient feedback",
      "Expert doctor profiles with ratings",
      "Responsive and accessible design",
      "Contact form with real-time booking options",
    ],
    technology: [
      "React.js",
      "TailwindCSS",
      "Figma",
      "Node.js",
      "MongoDB",
      "Firebase",
    ],
    role: "Designed and developed the frontend using React.js and TailwindCSS, Backend with Express and MongoDB. Focused on user-centered design and responsive layouts.",
    image_1: "/images/projects/doc-house.png",
    image_2: "/images/projects/doc-house-browser.png",
    live_demo: "https://doctor-house-client.vercel.app/",
    github_repository: "https://github.com/nahid-dev/Doctor-house-client",
  },
  {
    id: 2,
    name: "Traditional Food",
    tag: "Traditional Japanese Food Site",
    overview:
      "Traditional Food is a beautifully designed platform that celebrates the rich flavors of Japanese cuisine. The website features an interactive and visually appealing menu that allows users to browse through various dishes, complete with images, descriptions, and ingredient details. Built with a mobile-first approach, it offers a seamless experience across different screen sizes. The platform also integrates search and filter functionalities, making it easy for users to find their favorite meals. With its elegant design and structured content, it serves as both an ordering platform and an educational hub for food enthusiasts.",
    description:
      "An elegant food ordering website featuring traditional Japanese dishes, showcasing menu items with detailed descriptions and user-friendly navigation.",
    features: [
      "Interactive menu with dish details",
      "Search and filter functionality",
      "Mobile-first design for a smooth browsing experience",
      "Multi-language support",
      "SEO-optimized content",
    ],
    technology: ["React.js", "TailwindCSS", "Daisy UI", "Figma"],
    role: "Designed the UI/UX and developed the frontend with optimized layouts and smooth animations.",
    image_1: "/images/projects/trad-food.png",
    image_2: "/images/projects/food-browser.png",
    live_demo: "https://ass-with-fb.web.app/",
    github_repository: "https://github.com/nahid-dev/Chef-recipes",
  },
  {
    id: 3,
    name: "LEGO Toys",
    tag: "LEGO Toys - An E-commerce website",
    overview:
      "LEGO Toys is a feature-rich e-commerce platform designed for toy enthusiasts and collectors. The platform allows users to browse, search, and purchase LEGO products with ease. It incorporates a robust product catalog, user authentication, and a seamless checkout system with secure payment integration. The admin dashboard enables product management and order tracking, making it easy for sellers to update inventory and manage customer orders. With a visually appealing UI and smooth interactions, the platform provides a modern shopping experience that enhances user engagement and trust.",
    description:
      "A dynamic e-commerce platform focused on LEGO toys, featuring a modern shopping experience with secure checkout and product reviews.",
    features: [
      "Product catalog with filtering options",
      "Shopping cart and secure checkout",
      "User authentication and order history",
      "Admin panel for product management",
      "Responsive and animated UI",
    ],
    technology: ["React.js", "Figma", "Node.js", "Express.js", "MongoDB"],
    role: "Built the frontend with React.js and integrated the backend API using Node.js and MongoDB.",
    image_1: "/images/projects/lego-macbook.png",
    image_2: "/images/projects/lego-laptop.png",
    live_demo: "https://lego-set-ass-11.web.app/",
    github_repository: "https://github.com/nahid-dev/toy-project-client",
  },
  {
    id: 4,
    name: "Movix",
    tag: "Latest movies with IMDB rating",
    overview:
      "Movix is a cutting-edge movie discovery platform designed to keep users updated with the latest film releases. The platform dynamically fetches movie details, including IMDb ratings, trailers, and user reviews. With a user-friendly interface, users can search, filter, and bookmark their favorite movies. State management using Redux ensures seamless interactions, and the dark/light mode toggle provides a personalized browsing experience. Movix is an ideal solution for movie enthusiasts looking to explore and track their favorite films effortlessly.",
    description:
      "A movie discovery platform displaying the latest movies with IMDb ratings, offering an engaging way to explore films and get recommendations.",
    features: [
      "Dynamic movie listing with IMDB ratings",
      "Movie search and filtering",
      "Favorite movie saving option",
      "Redux for state management",
      "Dark/light mode toggle",
    ],
    technology: ["React.js", "Figma", "Redux", "CSS variables"],
    role: "Developed a highly interactive frontend and managed state efficiently with Redux.",
    image_1: "/images/projects/movie.png",
    image_2: "/images/projects/movie-lp.png",
    live_demo: "https://movix-website-nu.vercel.app/",
    github_repository: "https://github.com/nahid-dev/movix-website",
  },
];

export const statistics = [
  {
    id: 1,
    title: "Production Experience",
    helper_Text: "Years",
    length: 2,
    theme: {
      background: "highlight",
      icon: "/custom-svg/circle.svg",
    },
  },
  {
    id: 2,
    title: "Real-world Applications",
    helper_Text: "projects",
    length: 10,
    theme: {
      background: "dark-gray",
      icon: "/custom-svg/triangle.svg",
      border: true,
    },
  },
  {
    id: 3,
    title: "In modern web stack",
    helper_Text: "Technologies",
    length: 15,
    theme: {
      background: "lighter",
      icon: "/custom-svg/star.svg",
    },
  },
];
