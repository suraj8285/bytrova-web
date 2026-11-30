export const portfolioProjects = [
  {
    slug: "skilltok",
    name: "SkillTok",
    type: "Mobile Apps",
    label: "Live Flutter app",
    headline: "Learn, create and share skills through short videos.",
    description:
      "A learning-focused social video platform where people discover educational videos, explore topics matched to their interests, create and share knowledge, and follow creators.",
    problem:
      "People looking to learn through short videos need a focused way to discover useful topics and connect with creators who share what they know.",
    approach:
      "Build a video-first mobile experience for discovering learning content, sharing useful knowledge, and following creators.",
    solution:
      "A live Flutter app for discovering short educational videos, creating and sharing content, following creators, and engaging with the SkillTok community.",
    features: [
      "Interest-based content discovery",
      "Short educational videos",
      "Create and upload videos",
      "Follow creators",
      "Like and engage with videos",
      "Learning categories including technology, coding and English",
    ],
    technology: "Flutter, Dart, Java (Spring Boot), REST API, AWS S3, Bootstrap",
    contribution:
      "Full product development — Flutter app, Java REST API design and development, AWS S3 integration, Bootstrap web panel and production deployment.",
    status: "Live — available on Google Play",
    screens: ["Interest selection", "Learning feed", "Video player", "Create & upload", "Creator profiles"],
    outcome:
      "A live learning-focused social video app where people can discover, create and share educational content.",
    theme: "blue",
    preview: "Learn, create and share.",
    action: "Get on Google Play",
    live: true,
    storeUrl: "https://play.google.com/store/apps/details?id=com.skilltok.app",
  },
  {
    slug: "schoolos",
    name: "SchoolOS",
    type: "Custom Software",
    label: "School management system",
    headline: "Complete school management software for Indian schools.",
    description:
      "A comprehensive school ERP system handling admissions, attendance, fee management, timetables and parent communication — built for Indian schools.",
    problem:
      "Most Indian schools rely on manual registers and scattered WhatsApp messages for administration, leading to errors and lost time.",
    approach:
      "Design a role-based system for admins, teachers and parents with clear workflows for each — keeping it practical for non-technical staff.",
    solution:
      "A web-based school management system with Flutter mobile app for teachers and parents, PHP/MySQL backend and an admin dashboard.",
    features: [
      "Student admissions & records",
      "Attendance tracking",
      "Fee management & receipts",
      "Timetable management",
      "Parent communication",
      "Teacher & staff management",
      "Report cards",
    ],
    technology: "Flutter, PHP, MySQL, REST APIs, Firebase",
    contribution:
      "Complete product development — architecture, database design, backend APIs, Flutter app and web dashboard.",
    status: "Bytrova product — available for schools",
    screens: ["Dashboard", "Admissions", "Attendance", "Fee", "Timetable", "Reports"],
    outcome:
      "A production-ready school management product helping schools replace paper-based processes.",
    theme: "ink",
    preview: "Built for Indian schools.",
    action: "Explore SchoolOS",
    link: "/products/schoolos",
  },
  {
    slug: "tabletrail",
    name: "TableTrail",
    type: "Websites",
    label: "Restaurant website",
    headline: "A restaurant experience from menu to reservation.",
    description:
      "A responsive restaurant website with digital menu, location details and a reservation enquiry flow — built to replace scattered social posts and PDFs.",
    problem:
      "Restaurant guests had to jump between Instagram posts, PDF menus and Google Maps just to decide where to eat or how to book.",
    approach:
      "Bring the menu, venue details and reservation path into one mobile-first website with clear hierarchy and a simple next action.",
    solution:
      "A fast, responsive restaurant website connecting menu discovery, location information and a reservation enquiry form.",
    features: [
      "Digital menu with categories",
      "Reservation enquiry form",
      "Location and hours",
      "Mobile-first responsive layout",
      "Gallery section",
    ],
    technology: "React, Next.js, CSS, Vercel",
    contribution:
      "Full design and development — layout, menu structure, reservation flow and deployment.",
    status: "Concept project by Bytrova",
    screens: ["Home", "Menu", "Dish detail", "Reservation", "Contact"],
    outcome:
      "A clean, fast restaurant website that makes it easy for guests to find info and make a reservation.",
    theme: "tomato",
    preview: "A better seat at the table.",
    action: "View project",
  },
  {
    slug: "reproute",
    name: "RepRoute",
    type: "Mobile Apps",
    label: "Gym & fitness app",
    headline: "Gym discovery and member planning in one Flutter app.",
    description:
      "A Flutter gym app for exploring memberships, class schedules and booking sessions — built to give members one clear place for all gym information.",
    problem:
      "Gym members compare plans through WhatsApp messages, printed timetables and word of mouth — with no central place to book or plan.",
    approach:
      "Shape the experience around the member's key tasks: discover a class, understand availability and confirm the next visit.",
    solution:
      "A cross-platform Flutter app connecting membership plans, class timetables, trainer profiles and a booking flow.",
    features: [
      "Gym & class discovery",
      "Membership plan comparison",
      "Class timetable & booking",
      "Trainer profiles",
      "Session reminders",
    ],
    technology: "Flutter, Dart, Firebase, REST APIs",
    contribution:
      "UI design and Flutter development — membership flow, timetable UI and booking screens.",
    status: "Concept project by Bytrova",
    screens: ["Discover", "Plans", "Timetable", "Trainer profile", "Booking"],
    outcome:
      "A polished Flutter app making it easy for gym members to find, plan and book their next session.",
    theme: "blue",
    preview: "Find your next session.",
    action: "View project",
  },
  {
    slug: "glowdesk",
    name: "GlowDesk",
    type: "Web Apps",
    label: "Salon booking web app",
    headline: "Salon services with a simpler booking journey.",
    description:
      "A responsive salon booking web app for service selection, stylist browsing and appointment requests — replacing DM-based booking with a clean flow.",
    problem:
      "Clients book salon appointments through Instagram DMs with no way to compare services, check stylist availability or confirm timing.",
    approach:
      "Organise service details and stylist info around the appointment decision with a direct, low-friction booking path.",
    solution:
      "A responsive web app with service discovery, stylist profiles, appointment request and booking confirmation.",
    features: [
      "Service menu with pricing",
      "Stylist profiles & availability",
      "Appointment request & confirmation",
      "Client booking history",
      "Admin dashboard",
    ],
    technology: "React, Next.js, PHP, MySQL, REST APIs",
    contribution:
      "Full-stack development — frontend UI, booking logic, backend APIs and admin panel.",
    status: "Concept project by Bytrova",
    screens: ["Services", "Stylist", "Appointment", "Confirmation", "Client account"],
    outcome:
      "A clean booking web app that moves salon appointments from DMs to a structured, confirmable flow.",
    theme: "green",
    preview: "Good care, made simple.",
    action: "View project",
  },
];

export const portfolioFilters = ["All", "Mobile Apps", "Websites", "Web Apps", "Custom Software"];
