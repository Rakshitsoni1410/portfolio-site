import React, { useState } from "react";
import {
  FaSun,
  FaRobot,
  FaMoon,
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaGlobe,
  FaJava,
  FaCloud,
  FaPython,
  FaDatabase,
  FaLaptopCode,
  FaJs,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaPhp,
  FaCode,
  FaDownload,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiSpringboot,
  SiTailwindcss,
  SiFlutter,
  SiDjango,
  SiRedux,
  SiSocketdotio,
  SiCoursera,
  SiGeeksforgeeks,
  SiKaggle,
} from "react-icons/si";
/* ─── DATA ─── */
const KAGGLE_URL = "https://www.kaggle.com/rakshitsoni11";

const IBMIcon = ({ size = "text-base" }) => {
  return (
    <span className={`${size} font-black tracking-[0.25em] text-[#0f62fe]`}>
      IBM
    </span>
  );
};

const SKILLS = [
  {
    cat: "Frontend",
    items: [
      { name: "React.js", icon: <FaReact />, color: "#61dafb" },
      { name: "JavaScript", icon: <FaJs />, color: "#f7df1e" },
      { name: "Redux Toolkit", icon: <SiRedux />, color: "#764abc" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06b6d4" },
      { name: "HTML5", icon: <FaHtml5 />, color: "#e34f26" },
      { name: "CSS3", icon: <FaCss3Alt />, color: "#1572b6" },
      { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952b3" },
    ],
  },
  {
    cat: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs />, color: "#68a063" },
      { name: "Express.js", icon: <FaServer />, color: "#888888" },
      { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f" },
      { name: "Java", icon: <FaJava />, color: "#f89820" },
      { name: "Python", icon: <FaPython />, color: "#3776ab" },
      { name: "Django", icon: <SiDjango />, color: "#44b78b" },
      { name: "PHP", icon: <FaPhp />, color: "#777bb4" },
    ],
  },
  {
    cat: "Database & Tools",
    items: [
      { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" },
      { name: "MySQL", icon: <SiMysql />, color: "#4479a1" },
      { name: "GitHub", icon: <FaGithub />, color: "#6e7681" },
      { name: "JWT Auth", icon: <FaShieldAlt />, color: "#e535ab" },
      { name: "REST APIs", icon: <FaServer />, color: "#0ea5e9" },
      { name: "Git", icon: <FaCode />, color: "#f05032" },
      { name: "Socket.io", icon: <SiSocketdotio />, color: "#010101" },
    ],
  },
  {
    cat: "Mobile",
    items: [
      { name: "Flutter", icon: <SiFlutter />, color: "#02569b" },
      { name: "Dart", icon: <FaCode />, color: "#0175c2" },
      { name: "REST APIs", icon: <FaServer />, color: "#0ea5e9" },
      { name: "Firebase", icon: <FaDatabase />, color: "#ffca28" },
    ],
  },
];

const PROJECTS = [
  {
    title: "Bill Splitter — Full Stack App",
    subtitle: "Java + React · Full Stack",
    icon: "💸",
    status: "Live",
    desc: "Production-grade bill splitting app with JWT auth, group expense tracking, equal/percentage/exact split logic, UPI-style payment simulation with wallet system, activity feed, and budget management. Built with Java Spring Boot + React.js.",
    tech: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "JWT",
      "Socket.io",
      "Vite",
    ],
    color: "#6c63ff",
    github: "https://github.com/Rakshitsoni1410/bill-splitter",
    live: "https://bills-splitters-wise.netlify.app/",
    preview: "billsplitter",
  },
  {
    title: "BillKaro — GST Billing Software",
    subtitle: "MERN Stack · GST Compliant",
    icon: "🧾",
    status: "Live",
    desc: "Full-stack GST billing and invoicing platform for Indian businesses. Auto-generated invoice numbers, CGST/SGST calculation, customer database, khata (credit) ledger tracking, and WhatsApp bill sharing. Built with React, Node.js/Express, and MongoDB.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    color: "#0EA5A0",
    github: "https://github.com/Rakshitsoni1410/bills-software",
    live: "https://bills-software.netlify.app",
    preview: "billkaro",
  },

  {
    title: "Learning Management System",
    subtitle: "MERN · Redux Toolkit",
    icon: "📚",
    status: "Live",
    desc: "Full-featured LMS with course browsing, student enrollment, instructor dashboards, Redux state management, and real-time progress tracking.",
    tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    color: "#0ea5e9",
    github: "https://github.com/Rakshitsoni1410/courseplatform",
    live: "https://nextskilss.netlify.app/",
    preview: "lms",
  },
  {
    title: "Real-Time Ride Booking App",
    subtitle: "Real-time · Socket.io",
    icon: "🚖",
    status: "Completed",
    desc: "Uber-like ride booking with live driver location via WebSockets, JWT-based auth, and real-time booking status flow between rider and driver.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io", "JWT"],
    color: "#f59e0b",
    github: "https://github.com/Rakshitsoni1410/Get-your-ride",
    live: "https://get-your-rides.netlify.app/",
    preview: "ride",
  },
  {
    title: "Gold Weight Management",
    subtitle: "Business Tool · PDF Export",
    icon: "⚖️",
    status: "Live",
    desc: "Professional tool for gold jewellers to track input/output weight, calculate karat-wise loss per job, and export structured PDF reports.",
    tech: ["React", "Spring Boot", "MySQL", "Tailwind CSS", "Axios"],
    color: "#f97316",
    github: "https://github.com/Rakshitsoni1410/Weight-Management-Software",
    live: "https://weight-management-software.netlify.app",
    preview: "gold",
  },
  {
    title: "Jewellery E-Commerce",
    subtitle: "PHP · MySQL · Tailwind",
    icon: "💍",
    status: "Live",
    desc: "Responsive e-commerce site for a family jewellery business with product catalog, admin upload panel, and PHP/MySQL backend.",
    tech: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
    color: "#ec4899",
    github: "https://github.com/Rakshitsoni1410/gold-jewellery-websites",
    live: "https://rcsoni.netlify.app",
    preview: "ecommerce",
  },
  {
    title: "Smart Khata Book",
    subtitle: "Flutter · Cross-platform",
    icon: "📒",
    status: "Completed",
    desc: "Cross-platform Flutter mobile app for small businesses to manage credit/debit ledger entries with real-time balance calculation and offline-first local storage.",
    tech: ["Flutter", "Dart"],
    color: "#22c55e",
    github: "https://github.com/Rakshitsoni1410/smartkhatabook",
    live: "https://smartkhatabooks.netlify.app/",
    preview: "khata",
  },
  {
    title: "AI Chatbot Support System",
    subtitle: "Spring Boot · JWT Auth",
    icon: "🤖",
    status: "Completed",
    desc: "Full-stack AI chatbot with JWT auth, role-based access control, Spring Security REST APIs, and real-time chat UI. Built for Gemini/OpenAI API integration.",
    tech: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "JWT",
      "Spring Security",
    ],
    color: "#8b5cf6",
    github: "https://github.com/Rakshitsoni1410/ai-chat-support-system",
    live: "",
    preview: "chatbot",
  },
  {
    title: "Hospital Management System",
    subtitle: "Python · Django · SQLite",
    icon: "🏥",
    status: "Completed",
    desc: "Web-based system for managing patient records, appointments, and hospital staff workflows using Django ORM and admin interface.",
    tech: ["Python", "Django", "HTML", "CSS", "SQLite"],
    color: "#ef4444",
    github: "https://github.com/Rakshitsoni1410/hospital-in-django",
    live: "",
    preview: "hospital",
  },
];
{
  /* ── PROJECT SVG PREVIEWS ── */
}

const ProjectPreview = ({ type, color }) => {
  const c = color;
  const c2 = color + "44";
  const c3 = color + "22";

  const previews = {
    billsplitter: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        {/* Navbar */}
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <circle cx="16" cy="14" r="5" fill="white" fillOpacity="0.3" />
        <rect
          x="26"
          y="10"
          width="50"
          height="8"
          rx="4"
          fill="white"
          fillOpacity="0.4"
        />
        <rect
          x="200"
          y="10"
          width="40"
          height="8"
          rx="4"
          fill="white"
          fillOpacity="0.25"
        />
        <rect
          x="246"
          y="10"
          width="26"
          height="8"
          rx="4"
          fill="white"
          fillOpacity="0.5"
        />
        {/* Balance card */}
        <rect x="10" y="34" width="130" height="50" rx="8" fill="#1e293b" />
        <rect x="10" y="34" width="130" height="50" rx="8" fill={c3} />
        <text x="20" y="50" fontSize="7" fill={c} fontFamily="monospace">
          YOUR BALANCE
        </text>
        <text
          x="20"
          y="64"
          fontSize="14"
          fill="white"
          fontFamily="monospace"
          fontWeight="bold"
        >
          ₹1,200.00
        </text>
        <text x="20" y="76" fontSize="6" fill="#94a3b8">
          Others owe you
        </text>
        {/* Group card */}
        <rect x="148" y="34" width="124" height="50" rx="8" fill="#1e293b" />
        <text x="158" y="50" fontSize="7" fill="#94a3b8">
          GROUP
        </text>
        <text x="158" y="62" fontSize="9" fill="white" fontWeight="bold">
          Goa Trip 🏖️
        </text>
        <rect x="158" y="66" width="80" height="4" rx="2" fill={c2} />
        <rect x="158" y="66" width="50" height="4" rx="2" fill={c} />
        <text x="158" y="78" fontSize="6" fill="#94a3b8">
          ₹300 / ₹500 budget
        </text>
        {/* Expense list */}
        <rect x="10" y="90" width="260" height="16" rx="4" fill="#1e293b" />
        <rect x="16" y="95" width="16" height="6" rx="3" fill={c2} />
        <text x="36" y="101" fontSize="6" fill="white">
          🍕 Dinner
        </text>
        <text x="200" y="101" fontSize="7" fill={c} fontWeight="bold">
          ₹600
        </text>
        <text x="230" y="101" fontSize="5" fill="#94a3b8">
          by Rakshit
        </text>
        <rect x="10" y="110" width="260" height="16" rx="4" fill="#1e293b" />
        <rect x="16" y="115" width="16" height="6" rx="3" fill="#22c55e33" />
        <text x="36" y="121" fontSize="6" fill="white">
          ✈️ Hotel
        </text>
        <text x="200" y="121" fontSize="7" fill="#22c55e" fontWeight="bold">
          ₹1200
        </text>
        <text x="230" y="121" fontSize="5" fill="#94a3b8">
          by Raj
        </text>
      </svg>
    ),
    billkaro: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <text x="16" y="18" fontSize="8" fill="white">
          🧾 BillKaro
        </text>
        <rect
          x="220"
          y="8"
          width="50"
          height="12"
          rx="6"
          fill="white"
          fillOpacity="0.2"
        />
        <text x="228" y="17" fontSize="6.5" fill="white">
          GST Ready
        </text>
        {/* Stats row */}
        <rect x="10" y="34" width="84" height="34" rx="6" fill="#1e293b" />
        <text x="18" y="47" fontSize="6" fill="#94a3b8">
          Total Sales
        </text>
        <text x="18" y="60" fontSize="10" fill={c} fontWeight="bold">
          ₹84,500
        </text>
        <rect x="98" y="34" width="84" height="34" rx="6" fill="#1e293b" />
        <text x="106" y="47" fontSize="6" fill="#94a3b8">
          GST Collected
        </text>
        <text x="106" y="60" fontSize="10" fill="#22c55e" fontWeight="bold">
          ₹9,200
        </text>
        <rect x="186" y="34" width="84" height="34" rx="6" fill="#1e293b" />
        <text x="194" y="47" fontSize="6" fill="#94a3b8">
          Udhaar Pending
        </text>
        <text x="194" y="60" fontSize="10" fill="#ef4444" fontWeight="bold">
          ₹3,150
        </text>
        {/* Invoice rows */}
        <rect x="10" y="72" width="260" height="16" rx="4" fill="#1e293b" />
        <text x="18" y="82" fontSize="6" fill="white">
          SHREETRADERS-20260616-001
        </text>
        <rect x="216" y="76" width="44" height="8" rx="4" fill="#22c55e22" />
        <text x="222" y="82" fontSize="5.5" fill="#22c55e">
          Paid
        </text>
        <rect x="10" y="92" width="260" height="16" rx="4" fill="#1e293b" />
        <text x="18" y="102" fontSize="6" fill="white">
          SHREETRADERS-20260616-002
        </text>
        <rect x="216" y="96" width="44" height="8" rx="4" fill="#ef444422" />
        <text x="220" y="102" fontSize="5.5" fill="#ef4444">
          Udhaar
        </text>
        <rect x="10" y="112" width="260" height="16" rx="4" fill="#1e293b" />
        <text x="18" y="122" fontSize="6" fill="white">
          SHREETRADERS-20260616-003
        </text>
        <rect x="216" y="116" width="44" height="8" rx="4" fill="#22c55e22" />
        <text x="222" y="122" fontSize="5.5" fill="#22c55e">
          Paid
        </text>
        {/* MERN badge */}
        <rect x="10" y="130" width="56" height="9" rx="4.5" fill={c + "22"} />
        <text x="16" y="137" fontSize="5.5" fill={c} fontWeight="bold">
          MERN Stack
        </text>
      </svg>
    ),

    lms: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <text x="16" y="18" fontSize="8" fill="white">
          📚 NextSkills LMS
        </text>
        <rect
          x="220"
          y="8"
          width="50"
          height="12"
          rx="6"
          fill="white"
          fillOpacity="0.2"
        />
        <text x="228" y="17" fontSize="6.5" fill="white">
          Dashboard
        </text>
        {/* Course cards */}
        <rect x="10" y="34" width="80" height="60" rx="6" fill="#1e293b" />
        <rect x="10" y="34" width="80" height="28" rx="6" fill={c2} />
        <text x="20" y="52" fontSize="8">
          ⚛️
        </text>
        <text x="16" y="72" fontSize="6" fill="white" fontWeight="bold">
          React Mastery
        </text>
        <rect x="16" y="76" width="50" height="4" rx="2" fill="#334155" />
        <rect x="16" y="76" width="35" height="4" rx="2" fill={c} />
        <text x="16" y="88" fontSize="5" fill="#94a3b8">
          70% complete
        </text>
        <rect x="98" y="34" width="80" height="60" rx="6" fill="#1e293b" />
        <rect x="98" y="34" width="80" height="28" rx="6" fill="#22c55e22" />
        <text x="108" y="52" fontSize="8">
          ☕
        </text>
        <text x="104" y="72" fontSize="6" fill="white" fontWeight="bold">
          Java Spring
        </text>
        <rect x="104" y="76" width="50" height="4" rx="2" fill="#334155" />
        <rect x="104" y="76" width="20" height="4" rx="2" fill="#22c55e" />
        <text x="104" y="88" fontSize="5" fill="#94a3b8">
          40% complete
        </text>
        <rect x="186" y="34" width="84" height="60" rx="6" fill="#1e293b" />
        <rect x="186" y="34" width="84" height="28" rx="6" fill="#8b5cf622" />
        <text x="196" y="52" fontSize="8">
          🐍
        </text>
        <text x="192" y="72" fontSize="6" fill="white" fontWeight="bold">
          Python AI
        </text>
        <rect x="192" y="76" width="50" height="4" rx="2" fill="#334155" />
        <rect x="192" y="76" width="10" height="4" rx="2" fill="#8b5cf6" />
        <text x="192" y="88" fontSize="5" fill="#94a3b8">
          20% complete
        </text>
        {/* Stats bar */}
        <rect x="10" y="100" width="260" height="30" rx="6" fill="#1e293b" />
        <text x="20" y="112" fontSize="6" fill="#94a3b8">
          Students Enrolled
        </text>
        <text x="20" y="123" fontSize="8" fill={c} fontWeight="bold">
          1,240
        </text>
        <text x="110" y="112" fontSize="6" fill="#94a3b8">
          Courses
        </text>
        <text x="110" y="123" fontSize="8" fill="#22c55e" fontWeight="bold">
          24
        </text>
        <text x="180" y="112" fontSize="6" fill="#94a3b8">
          Completion Rate
        </text>
        <text x="180" y="123" fontSize="8" fill="#f59e0b" fontWeight="bold">
          87%
        </text>
      </svg>
    ),

    ride: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        {/* Map background */}
        <rect x="0" y="0" width="280" height="140" fill="#1a2744" rx="8" />
        <line
          x1="0"
          y1="40"
          x2="280"
          y2="40"
          stroke="#1e3a6e"
          strokeWidth="8"
        />
        <line
          x1="0"
          y1="80"
          x2="280"
          y2="80"
          stroke="#1e3a6e"
          strokeWidth="8"
        />
        <line
          x1="0"
          y1="120"
          x2="280"
          y2="120"
          stroke="#1e3a6e"
          strokeWidth="8"
        />
        <line
          x1="60"
          y1="0"
          x2="60"
          y2="140"
          stroke="#1e3a6e"
          strokeWidth="8"
        />
        <line
          x1="140"
          y1="0"
          x2="140"
          y2="140"
          stroke="#1e3a6e"
          strokeWidth="8"
        />
        <line
          x1="220"
          y1="0"
          x2="220"
          y2="140"
          stroke="#1e3a6e"
          strokeWidth="8"
        />
        {/* Route */}
        <path
          d="M 50 110 Q 100 60 180 50"
          stroke={c}
          strokeWidth="3"
          fill="none"
          strokeDasharray="6 3"
        />
        {/* Pickup pin */}
        <circle cx="50" cy="110" r="8" fill="#22c55e" />
        <text x="46" y="114" fontSize="8" fill="white">
          A
        </text>
        {/* Dropoff pin */}
        <circle cx="180" cy="50" r="8" fill={c} />
        <text x="176" y="54" fontSize="8" fill="white">
          B
        </text>
        {/* Car */}
        <rect x="105" y="74" width="20" height="12" rx="3" fill={c} />
        <rect x="108" y="70" width="14" height="8" rx="2" fill={c} />
        <circle cx="109" cy="87" r="3" fill="#0f172a" />
        <circle cx="121" cy="87" r="3" fill="#0f172a" />
        {/* Info panel */}
        <rect
          x="10"
          y="95"
          width="100"
          height="38"
          rx="6"
          fill="#0f172a"
          fillOpacity="0.9"
        />
        <text x="18" y="108" fontSize="6" fill="#94a3b8">
          Driver arriving in
        </text>
        <text x="18" y="120" fontSize="12" fill={c} fontWeight="bold">
          3 min
        </text>
        <text x="18" y="128" fontSize="5.5" fill="#94a3b8">
          🚖 Raj Kumar • ⭐ 4.9
        </text>
        {/* Socket badge */}
        <rect
          x="170"
          y="110"
          width="100"
          height="20"
          rx="6"
          fill="#0f172a"
          fillOpacity="0.9"
        />
        <circle cx="182" cy="120" r="4" fill="#22c55e" />
        <text x="190" y="124" fontSize="6" fill="white">
          Live tracking active
        </text>
      </svg>
    ),

    gold: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <text x="16" y="18" fontSize="8" fill="white">
          ⚖️ Gold Weight Manager
        </text>
        {/* Stats row */}
        <rect x="10" y="34" width="78" height="36" rx="6" fill="#1e293b" />
        <text x="18" y="47" fontSize="6" fill="#94a3b8">
          Input Weight
        </text>
        <text x="18" y="62" fontSize="11" fill={c} fontWeight="bold">
          245.5g
        </text>
        <rect x="96" y="34" width="78" height="36" rx="6" fill="#1e293b" />
        <text x="104" y="47" fontSize="6" fill="#94a3b8">
          Output Weight
        </text>
        <text x="104" y="62" fontSize="11" fill="#22c55e" fontWeight="bold">
          238.2g
        </text>
        <rect x="182" y="34" width="88" height="36" rx="6" fill="#1e293b" />
        <text x="190" y="47" fontSize="6" fill="#94a3b8">
          Net Loss
        </text>
        <text x="190" y="62" fontSize="11" fill="#ef4444" fontWeight="bold">
          7.3g
        </text>
        {/* Table */}
        <rect x="10" y="76" width="260" height="12" rx="0" fill="#1e293b" />
        <text x="16" y="85" fontSize="6" fill="#94a3b8">
          Job ID
        </text>
        <text x="70" y="85" fontSize="6" fill="#94a3b8">
          Karat
        </text>
        <text x="120" y="85" fontSize="6" fill="#94a3b8">
          Input
        </text>
        <text x="170" y="85" fontSize="6" fill="#94a3b8">
          Output
        </text>
        <text x="220" y="85" fontSize="6" fill="#94a3b8">
          Loss
        </text>
        <rect x="10" y="90" width="260" height="12" rx="0" fill="#0f172a" />
        <text x="16" y="99" fontSize="6" fill="white">
          #001
        </text>
        <text x="70" y="99" fontSize="6" fill={c}>
          22K
        </text>
        <text x="120" y="99" fontSize="6" fill="white">
          50.0g
        </text>
        <text x="170" y="99" fontSize="6" fill="white">
          48.5g
        </text>
        <text x="220" y="99" fontSize="6" fill="#ef4444">
          1.5g
        </text>
        <rect x="10" y="104" width="260" height="12" rx="0" fill="#1e293b" />
        <text x="16" y="113" fontSize="6" fill="white">
          #002
        </text>
        <text x="70" y="113" fontSize="6" fill={c}>
          18K
        </text>
        <text x="120" y="113" fontSize="6" fill="white">
          30.0g
        </text>
        <text x="170" y="113" fontSize="6" fill="white">
          28.8g
        </text>
        <text x="220" y="113" fontSize="6" fill="#ef4444">
          1.2g
        </text>
        {/* Export button */}
        <rect x="186" y="120" width="84" height="14" rx="7" fill={c} />
        <text x="208" y="130" fontSize="6.5" fill="white" fontWeight="bold">
          Export PDF
        </text>
      </svg>
    ),

    ecommerce: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <text x="16" y="18" fontSize="8" fill="white">
          💍 RC Soni Jewellers
        </text>
        <rect
          x="240"
          y="8"
          width="30"
          height="12"
          rx="6"
          fill="white"
          fillOpacity="0.2"
        />
        <text x="246" y="17" fontSize="7" fill="white">
          🛒 3
        </text>
        {/* Product grid */}
        <rect x="10" y="34" width="60" height="55" rx="6" fill="#1e293b" />
        <rect x="10" y="34" width="60" height="35" rx="6" fill={c + "33"} />
        <text x="30" y="58" fontSize="18">
          💍
        </text>
        <text x="14" y="78" fontSize="5.5" fill="white">
          Gold Ring
        </text>
        <text x="14" y="86" fontSize="6" fill={c} fontWeight="bold">
          ₹12,500
        </text>
        <rect x="78" y="34" width="60" height="55" rx="6" fill="#1e293b" />
        <rect x="78" y="34" width="60" height="35" rx="6" fill={c + "22"} />
        <text x="98" y="58" fontSize="18">
          📿
        </text>
        <text x="82" y="78" fontSize="5.5" fill="white">
          Necklace
        </text>
        <text x="82" y="86" fontSize="6" fill={c} fontWeight="bold">
          ₹45,000
        </text>
        <rect x="146" y="34" width="60" height="55" rx="6" fill="#1e293b" />
        <rect x="146" y="34" width="60" height="35" rx="6" fill={c + "33"} />
        <text x="166" y="58" fontSize="18">
          ⌚
        </text>
        <text x="150" y="78" fontSize="5.5" fill="white">
          Bracelet
        </text>
        <text x="150" y="86" fontSize="6" fill={c} fontWeight="bold">
          ₹8,200
        </text>
        <rect x="214" y="34" width="56" height="55" rx="6" fill="#1e293b" />
        <rect x="214" y="34" width="56" height="35" rx="6" fill={c + "22"} />
        <text x="231" y="58" fontSize="18">
          👑
        </text>
        <text x="218" y="78" fontSize="5.5" fill="white">
          Crown Set
        </text>
        <text x="218" y="86" fontSize="6" fill={c} fontWeight="bold">
          ₹95,000
        </text>
        {/* Cart summary */}
        <rect x="10" y="96" width="260" height="36" rx="6" fill="#1e293b" />
        <text x="18" y="110" fontSize="6.5" fill="white" fontWeight="bold">
          Order Summary
        </text>
        <text x="18" y="122" fontSize="6" fill="#94a3b8">
          3 items · Gold Ring, Necklace +1
        </text>
        <rect x="196" y="100" width="64" height="24" rx="6" fill={c} />
        <text x="210" y="115" fontSize="7" fill="white" fontWeight="bold">
          Checkout
        </text>
      </svg>
    ),

    khata: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        {/* Mobile frame */}
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect x="80" y="5" width="120" height="130" rx="12" fill="#1e293b" />
        <rect
          x="80"
          y="5"
          width="120"
          height="130"
          rx="12"
          fill="#1e293b"
          stroke="#334155"
          strokeWidth="1"
        />
        {/* Status bar */}
        <rect x="80" y="5" width="120" height="18" rx="12" fill={c} />
        <rect x="80" y="14" width="120" height="9" fill={c} />
        <text x="110" y="16" fontSize="6" fill="white">
          SmartKhata 📒
        </text>
        {/* Balance */}
        <rect x="88" y="26" width="104" height="30" rx="8" fill={c + "22"} />
        <text x="110" y="38" fontSize="6" fill="#94a3b8">
          Total Balance
        </text>
        <text x="100" y="50" fontSize="12" fill={c} fontWeight="bold">
          ₹24,500
        </text>
        {/* Entries */}
        <rect x="88" y="60" width="104" height="14" rx="4" fill="#0f172a" />
        <circle cx="98" cy="67" r="4" fill="#22c55e33" />
        <text x="105" y="70" fontSize="6" fill="white">
          Ramesh Kumar
        </text>
        <text x="160" y="70" fontSize="6.5" fill="#22c55e" fontWeight="bold">
          +₹500
        </text>
        <rect x="88" y="77" width="104" height="14" rx="4" fill="#0f172a" />
        <circle cx="98" cy="84" r="4" fill="#ef444433" />
        <text x="105" y="87" fontSize="6" fill="white">
          Suresh Patel
        </text>
        <text x="160" y="87" fontSize="6.5" fill="#ef4444" fontWeight="bold">
          -₹200
        </text>
        <rect x="88" y="94" width="104" height="14" rx="4" fill="#0f172a" />
        <circle cx="98" cy="101" r="4" fill="#22c55e33" />
        <text x="105" y="104" fontSize="6" fill="white">
          Mahesh Shah
        </text>
        <text x="160" y="104" fontSize="6.5" fill="#22c55e" fontWeight="bold">
          +₹1,200
        </text>
        {/* Add button */}
        <rect x="116" y="116" width="48" height="14" rx="7" fill={c} />
        <text x="128" y="125" fontSize="7" fill="white" fontWeight="bold">
          + Add
        </text>
      </svg>
    ),
    chatbot: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <circle cx="16" cy="14" r="5" fill="white" fillOpacity="0.3" />
        <text x="26" y="18" fontSize="8" fill="white" fontFamily="monospace">
          🤖 AI Support Chat
        </text>
        <rect x="200" y="8" width="12" height="12" rx="6" fill="#22c55e" />
        {/* Chat bubbles */}
        <rect x="10" y="34" width="140" height="20" rx="10" fill="#1e293b" />
        <text x="18" y="46" fontSize="6.5" fill="#94a3b8">
          How can I reset my password?
        </text>
        <rect x="130" y="58" width="140" height="20" rx="10" fill={c} />
        <text x="138" y="70" fontSize="6.5" fill="white">
          Go to Settings → Security
        </text>
        <rect x="10" y="82" width="120" height="20" rx="10" fill="#1e293b" />
        <text x="18" y="94" fontSize="6.5" fill="#94a3b8">
          What are your features?
        </text>
        <rect x="140" y="106" width="130" height="20" rx="10" fill={c} />
        <text x="148" y="118" fontSize="6.5" fill="white">
          I can help with support!
        </text>
        {/* JWT badge */}
        <rect x="10" y="126" width="35" height="10" rx="5" fill={c + "44"} />
        <text x="14" y="133" fontSize="5.5" fill={c} fontWeight="bold">
          JWT Auth
        </text>
        <rect x="50" y="126" width="50" height="10" rx="5" fill="#22c55e22" />
        <text x="54" y="133" fontSize="5.5" fill="#22c55e" fontWeight="bold">
          Spring Security
        </text>
      </svg>
    ),
    hospital: (
      <svg viewBox="0 0 280 140" className="w-full h-full">
        <rect width="280" height="140" fill="#0f172a" rx="8" />
        <rect width="280" height="28" fill={c} rx="8" />
        <rect y="20" width="280" height="8" fill={c} />
        <text x="16" y="18" fontSize="8" fill="white">
          🏥 Hospital Management
        </text>
        {/* Stats */}
        <rect x="10" y="34" width="58" height="30" rx="6" fill="#1e293b" />
        <text x="18" y="47" fontSize="6" fill="#94a3b8">
          Patients
        </text>
        <text x="18" y="58" fontSize="11" fill={c} fontWeight="bold">
          124
        </text>
        <rect x="74" y="34" width="58" height="30" rx="6" fill="#1e293b" />
        <text x="82" y="47" fontSize="6" fill="#94a3b8">
          Appointments
        </text>
        <text x="82" y="58" fontSize="11" fill="#22c55e" fontWeight="bold">
          38
        </text>
        <rect x="138" y="34" width="58" height="30" rx="6" fill="#1e293b" />
        <text x="146" y="47" fontSize="6" fill="#94a3b8">
          Doctors
        </text>
        <text x="146" y="58" fontSize="11" fill="#f59e0b" fontWeight="bold">
          12
        </text>
        <rect x="202" y="34" width="68" height="30" rx="6" fill="#1e293b" />
        <text x="210" y="47" fontSize="6" fill="#94a3b8">
          Beds Free
        </text>
        <text x="210" y="58" fontSize="11" fill="#8b5cf6" fontWeight="bold">
          45
        </text>
        {/* Patient table */}
        <rect x="10" y="70" width="260" height="11" rx="0" fill="#1e293b" />
        <text x="16" y="79" fontSize="6" fill="#94a3b8">
          Patient
        </text>
        <text x="90" y="79" fontSize="6" fill="#94a3b8">
          Doctor
        </text>
        <text x="160" y="79" fontSize="6" fill="#94a3b8">
          Date
        </text>
        <text x="220" y="79" fontSize="6" fill="#94a3b8">
          Status
        </text>
        <rect x="10" y="83" width="260" height="11" rx="0" fill="#0f172a" />
        <text x="16" y="92" fontSize="6" fill="white">
          Raj Patel
        </text>
        <text x="90" y="92" fontSize="6" fill="white">
          Dr. Mehta
        </text>
        <text x="160" y="92" fontSize="6" fill="white">
          06 Jun
        </text>
        <rect x="216" y="85" width="40" height="7" rx="3" fill="#22c55e22" />
        <text x="224" y="91" fontSize="5.5" fill="#22c55e">
          Confirmed
        </text>
        <rect x="10" y="96" width="260" height="11" rx="0" fill="#1e293b" />
        <text x="16" y="105" fontSize="6" fill="white">
          Sita Sharma
        </text>
        <text x="90" y="105" fontSize="6" fill="white">
          Dr. Shah
        </text>
        <text x="160" y="105" fontSize="6" fill="white">
          07 Jun
        </text>
        <rect x="216" y="98" width="40" height="7" rx="3" fill="#f59e0b22" />
        <text x="222" y="104" fontSize="5.5" fill="#f59e0b">
          Pending
        </text>
        <rect x="10" y="109" width="260" height="11" rx="0" fill="#0f172a" />
        <text x="16" y="118" fontSize="6" fill="white">
          Mohan Das
        </text>
        <text x="90" y="118" fontSize="6" fill="white">
          Dr. Verma
        </text>
        <text x="160" y="118" fontSize="6" fill="white">
          08 Jun
        </text>
        <rect x="216" y="111" width="40" height="7" rx="3" fill={c + "22"} />
        <text x="224" y="117" fontSize="5.5" fill={c}>
          Scheduled
        </text>
        {/* Django badge */}
        <rect x="10" y="126" width="38" height="10" rx="5" fill="#44b78b22" />
        <text x="15" y="133" fontSize="5.5" fill="#44b78b" fontWeight="bold">
          Django ORM
        </text>
      </svg>
    ),
  };

  return previews[type] || previews["billsplitter"];
};
const TIMELINE = [
  {
    year: "2022",
    title: "Started BCA",
    sub: "Indus University, Ahmedabad",
    desc: "Began Computer Applications degree — CGPA 7.5. First exposure to programming with C, Java, and HTML.",
    color: "#0ea5e9",
    icon: "🎓",
  },
  {
    year: "2023",
    title: "First Full-Stack Projects",
    sub: "PHP · Django · MySQL",
    desc: "Built Jewellery E-Commerce (PHP/MySQL admin panel with inventory & order tracking) and Hospital Management System (Django ORM for patients, appointments, staff).",
    color: "#8b5cf6",
    icon: "💻",
  },
  {
    year: "2024",
    title: "MERN Stack Deep Dive",
    sub: "React · Redux · Node.js · Socket.io",
    desc: "Shipped an LMS with instructor dashboards and real-time progress tracking, a real-time Uber-style ride booking app with live driver tracking, and BillKaro — a GST billing platform with auto invoice numbering and WhatsApp bill sharing.",
    color: "#22c55e",
    icon: "🚀",
  },
  {
    year: "2024",
    title: "Cross-Platform Development",
    sub: "Flutter · Dart",
    desc: "Built Smart Khata Book — an offline-first credit/debit ledger app for small businesses with real-time balance tracking and AI-powered ERP features.",
    color: "#f59e0b",
    icon: "📱",
  },
  {
    year: "2025",
    title: "Started MCA",
    sub: "GLS University, Ahmedabad · Expected 2027",
    desc: "Pursuing Master of Computer Applications, going deeper into Java, Spring Security, and system design.",
    color: "#ec4899",
    icon: "🏫",
  },
  {
    year: "2025",
    title: "Java / Spring Boot Specialization",
    sub: "Spring Security · JWT · BCrypt",
    desc: "Built Bill Splitter (UPI-style wallet payments, group expense splitting, BCrypt encryption), Gold Weight Management System (karat-wise net loss tracking for jewellers), and an AI Chatbot with role-based access, architected for Gemini/OpenAI integration.",
    color: "#6c63ff",
    icon: "☕",
  },
  {
    year: "Now",
    title: "Open to Work",
    sub: "Full-time · Internship · Freelance",
    desc: "357+ LeetCode problems solved (115-day max streak), 8+ HackerRank certifications. Actively seeking internship/fresher roles in Ahmedabad or remote.",
    color: "#f97316",
    icon: "🎯",
    current: true,
  },
];

/* ─── UPDATED CERTS DATA ─────────────────────────────────────── */
const KAGGLE_1_YEAR_ICON =
  "data:image/webp;base64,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";
const KAGGLE_COMMUNITY_MEMBER_ICON =
  "data:image/webp;base64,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";
const CERTS = [
  {
    name: "1 Year on Kaggle",
    icon: <img src={KAGGLE_1_YEAR_ICON} alt="" className="w-10 h-10 object-contain" />,
    color: "#20beff",
    link: KAGGLE_URL,
    platform: "Kaggle",
    platformColor: "#20beff",
    platformIcon: <SiKaggle size={32} />,
    badge: "Verified",
  },
  {
    name: "Kaggle Community Member",
    icon: <img src={KAGGLE_COMMUNITY_MEMBER_ICON} alt="" className="w-10 h-10 object-contain" />,
    color: "#20beff",
    link: KAGGLE_URL,
    platform: "Kaggle",
    platformColor: "#20beff",
    platformIcon: <SiKaggle size={32} />,
    badge: "Verified",
  },
  {
    name: "Java (Basic)",
    icon: <FaJava />,
    color: "#f89820",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "JavaScript (Basic)",
    icon: <FaJs />,
    color: "#f7df1e",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "JavaScript (Intermediate)",
    icon: <FaJs />,
    color: "#f7df1e",
    link: "https://www.hackerrank.com/certificates/iframe/b04991b66fe0",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "SQL (Basic)",
    icon: <FaDatabase />,
    color: "#4479a1",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "SQL (Intermediate)",
    icon: <FaDatabase />,
    color: "#4479a1",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "CSS (Basic)",
    icon: <FaCss3Alt />,
    color: "#1572b6",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Python (Basic)",
    icon: <FaPython />,
    color: "#3776ab",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Problem Solving (Basic)",
    icon: <FaCode />,
    color: "#22c55e",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "C# (Basic)",
    icon: <FaCode />,
    color: "#9b4f96",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "React (Basic)",
    icon: <FaReact />,
    color: "#61dafb",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Frontend Developer (React)",
    icon: <FaReact />,
    color: "#61dafb",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "ROLE",
    roleColor: "#1a3a6e",
  },
  {
    name: "Software Engineer Intern",
    icon: <FaCode />,
    color: "#a78bfa",
    link: "https://www.hackerrank.com/profile/rakshitsoni544",
    platform: "HackerRank",
    platformColor: "#2ec866",
    platformIcon: <FaHackerrank />,
    badge: "Verified",
    type: "ROLE",
    roleColor: "#1a3a6e",
  },
  {
    name: "Complete Bootstrap Course",
    icon: <FaBootstrap />,
    color: "#7952b3",
    link: "https://media.geeksforgeeks.org/courses/certificates/c217300c0857a36da426f5c32fe45a19.pdf",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "DevOps - Skill Up",
    icon: <FaServer />,
    color: "#2f8d46",
    link: "https://www.geeksforgeeks.org/certificate/ef55174d1084ada26cb006ba9d569466",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Next.js Development",
    icon: <FaCode />,
    color: "#2f8d46",
    link: "https://www.geeksforgeeks.org/certificate/3c5c7bb0ddc5e142e8072bebd4f12923",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "API Bootcamp (Postman)",
    icon: <FaServer />,
    color: "#ff6c37",
    link: "https://www.geeksforgeeks.org/certificate/cf1e979cc5100c3db5694b917a10abd1",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "React JS Development",
    icon: <FaReact />,
    color: "#61dafb",
    link: "https://www.geeksforgeeks.org/certificate/d0b746109a4c8b938f93418986076e07",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Front-End Interview Prep",
    icon: <FaLaptopCode />,
    color: "#38bdf8",
    link: "https://www.geeksforgeeks.org/certificate/74082e51017b8bcf9424a2d529ea1d99",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "SQL - Skill Up",
    icon: <FaDatabase />,
    color: "#4479a1",
    link: "https://www.geeksforgeeks.org/certificate/eed10ec4fe7c509d0de29c371c6b9478",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "AWS Cloud Practitioner",
    icon: <FaCloud />,
    color: "#ff9900",
    link: "https://www.geeksforgeeks.org/certificate/2f5397b758408717516797a63df6992e",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "AWS Solution Architect Associate",
    icon: <FaCloud />,
    color: "#ff9900",
    link: "https://www.geeksforgeeks.org/certificate/9a56f8e273066c147ed14e062c5c3327",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Introduction to Generative AI with Snowflake",
    icon: <FaRobot />,
    color: "#29B5E8",
    link: "https://www.geeksforgeeks.org/certificate/3157dc0d1848b3d35093799887487530",
    platform: "GeeksforGeeks",
    platformColor: "#2f8d46",
    platformIcon: <SiGeeksforgeeks />,
    badge: "Verified",
    type: "SKILL",
  },
  {
  name: "Zoho ManageEngine",
  icon: <FaServer />,
  color: "#2f8d46",
  link: "https://media.geeksforgeeks.org/courses/certificates/7eb3b8fa61109eabb0f7a5a73fe8b348.pdf",
  platform: "GeeksforGeeks",
  platformColor: "#2f8d46",
  platformIcon: <SiGeeksforgeeks />,
  badge: "Verified",
  type: "SKILL",
},
{
  name: "Lyzr AI - Nation SkillUp",
  icon: <FaRobot />,
  color: "#2f8d46",
  link: "https://www.geeksforgeeks.org/certificate/214fcff2fb64b830223a11f047f1a44b",
  platform: "GeeksforGeeks",
  platformColor: "#2f8d46",
  platformIcon: <SiGeeksforgeeks />,
  badge: "Verified",
  type: "SKILL",
},
  {
    name: "HTML, CSS & JavaScript",
    icon: <FaGlobe />,
    color: "#0056d3",
    link: "https://coursera.org/verify/QBZAL6TBSX8K",
    platform: "Coursera",
    platformColor: "#0056d3",
    platformIcon: <SiCoursera />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "CRUD Operations in MongoDB",
    icon: <SiMongodb />,
    color: "#00ED64",
    link: "https://www.credly.com/badges/6429360f-e99f-4ed6-96ef-6ab383457754/public_url",
    platform: "MongoDB",
    platformColor: "#00ED64",
    platformIcon: <SiMongodb />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "From Relational Model (SQL) to MongoDB's Document Model",
    icon: <SiMongodb />,
    color: "#00ED64",
    link: "https://www.credly.com/badges/05b1c916-0c43-47c2-bf82-8ba672eefb0e/public_url",
    platform: "MongoDB",
    platformColor: "#00ED64",
    platformIcon: <SiMongodb />,
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Web Development Fundamentals",
    icon: <FaLaptopCode />,
    color: "#0f62fe",
    link: "https://www.credly.com/badges/346cccdc-d4c6-4873-8e95-7851eba67631/public_url",
    platform: "IBM",
    platformColor: "#0f62fe",
    platformIcon: (
      <span className="font-black text-[11px] tracking-widest text-[#0f62fe]">
        IBM
      </span>
    ),
    badge: "Verified",
    type: "SKILL",
  },
  {
    name: "Code Generation Using IBM Granite",
    icon: <FaRobot />,
    color: "#0f62fe",
    link: "https://www.credly.com/badges/0153f9c9-f786-453e-9e92-dff255b36ed4/public_url",
    platform: "IBM",
    platformColor: "#0f62fe",
    platformIcon: <IBMIcon />,
    badge: "Verified",
    type: "SKILL",
  },
  {
  name: "AWS ML Basics",
  icon: <FaCloud />,
  color: "#ff9900",
  link: "https://drive.google.com/file/d/1NEPyTd8jznBK7Ggre1AKZJUNtVBAi66B/view?usp=sharing",
  platform: "AWS",
  platformColor: "#ff9900",
  platformIcon: <FaCloud />,
  badge: "Verified",
  type: "SKILL",
},
];
const PLATFORMS = [...new Set(CERTS.map((c) => c.platform))];
const countFor = (platform) =>
  CERTS.filter((c) => c.platform === platform).length;
const SOCIAL = [
  {
    label: "Kaggle",
    icon: <SiKaggle size="1.6em" />,
    url: KAGGLE_URL,
  },
  {
    label: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/Rakshitsoni1410",
  },
  {
    label: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/rakshitrsoni1410/",
  },
  {
    label: "LeetCode",
    icon: <FaCode />,
    url: "https://leetcode.com/u/rakshitsoni1410",
  },
  {
    label: "HackerRank",
    icon: <FaHackerrank />,
    url: "https://www.hackerrank.com/profile/rakshitsoni544",
  },
  {
    label: "GFG",
    icon: <FaGlobe />,
    url: "https://www.geeksforgeeks.org/user/rakshitsoni1410/",
  },
];


const RESUME =
  "https://hackerrank-resume.s3.us-east-1.amazonaws.com/uploads/22674395/MjI2NzQzOTU=.pdf";
const NAV = ["Projects", "Skills", "Experience", "Certificates", "Contact"];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Source+Sans+3:wght@400;600&display=swap');
html{scroll-behavior:smooth}
body{margin:0}
.rs{--bg:#fff;--soft:#f1f4f9;--ink:#14213d;--muted:#526079;--line:#d9e0ec;--blue:#2447d8;--on:#fff;
  background:var(--bg);color:var(--ink);font:400 1.0625rem/1.6 'Source Sans 3',system-ui,sans-serif;min-height:100vh}
.rs.dark{--bg:#101728;--soft:#18213a;--ink:#eef2fb;--muted:#a9b5cc;--line:#2b3654;--blue:#8fa6ff;--on:#101728}
.rs *{box-sizing:border-box}
.rs h1,.rs h2,.rs h3{font-family:'Bricolage Grotesque',system-ui,sans-serif;line-height:1.1;margin:0;text-wrap:balance}
.rs p{margin:0}
.rs a{color:var(--blue);text-underline-offset:3px}
.rs :focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
.top{position:sticky;top:0;z-index:10;background:var(--bg);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:60px;flex-wrap:wrap}
.top nav{display:flex;gap:20px;flex-wrap:wrap}
.top nav a{color:var(--muted);text-decoration:none;font-weight:600}
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:8px;border:1.5px solid var(--blue);
  background:transparent;color:var(--blue);font:600 1rem 'Source Sans 3',system-ui,sans-serif;cursor:pointer;text-decoration:none}
.rs a.btn.solid,.btn.solid{background:var(--blue);color:var(--on)}
.hero{display:grid;grid-template-columns:1fr 260px;gap:48px;align-items:center;padding-top:72px;padding-bottom:64px}
.hero h1{font-size:clamp(3rem,9vw,5.75rem);font-weight:800;letter-spacing:-.025em}
.lead{font-size:1.3rem;max-width:34ch;margin-top:20px!important}
.row{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.photo{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:120px 120px 12px 12px;background:var(--soft)}
.facts{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;border-top:2px solid var(--ink);padding:18px 0 0;margin:0 auto 24px;width:calc(100% - 40px);max-width:1000px}
.facts dt{color:var(--muted);font-size:.95rem}
.facts dd{margin:2px 0 0;font-weight:600}
.sec{padding:72px 0;scroll-margin-top:60px}
.sec.alt{background:var(--soft)}
.sec h2{font-size:2.25rem;margin-bottom:32px}
.feature{display:grid;grid-template-columns:1.3fr 1fr;gap:40px;background:var(--soft);border-radius:20px;padding:32px}
.rs h3{font-size:1.4rem;font-weight:600}
.muted{color:var(--muted)}
.tech{margin-top:10px!important;color:var(--muted);font-size:.95rem}
.links{display:flex;gap:18px;margin-top:14px;font-weight:600}
.split{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:24px}
.split label{display:block;font-size:.95rem;color:var(--muted);margin-bottom:14px}
.split input,.form input,.form textarea{width:100%;padding:11px 12px;border-radius:8px;border:1px solid var(--line);
  background:var(--bg);color:var(--ink);font:inherit}
.share{display:flex;justify-content:space-between;border-top:1px dashed var(--line);padding:7px 0;font-variant-numeric:tabular-nums}
.list{margin-top:24px}
.thumb{aspect-ratio:2/1;margin-bottom:14px;border-radius:10px;overflow:hidden;background:#0f172a}
.thumb svg{display:block;width:100%;height:100%}
.thumb.big{margin-bottom:20px}
.item{display:grid;grid-template-columns:1fr 1.5fr;gap:32px;padding:28px 0;border-bottom:1px solid var(--line)}
.lines{display:grid;grid-template-columns:200px 1fr;gap:16px 32px}
.lines strong{font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:1.15rem}
.time{list-style:none;padding:0;margin:0}
.time li{display:grid;grid-template-columns:90px 1fr;gap:24px;padding:18px 0;border-top:1px solid var(--line)}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px}
.chip{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:6px 14px;font:inherit;cursor:pointer}
.chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.certs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px}
.rs a.cert{display:flex;gap:12px;align-items:center;padding:14px;border-radius:10px;background:var(--bg);
  border:1px solid var(--line);color:var(--ink);text-decoration:none;line-height:1.3}
.rs a.cert:hover{border-color:var(--blue)}
.cert i{width:40px;flex:none;display:flex;justify-content:center;font-size:1.5rem;font-style:normal}
.cert small{display:block;color:var(--muted)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.form{display:grid;gap:12px}
@media(max-width:760px){
  .hero,.feature,.item,.two,.lines{grid-template-columns:1fr}
  .hero{padding-top:40px;gap:32px}
  .photo{max-width:220px;order:-1}
  .facts{grid-template-columns:1fr 1fr}
  .certs{grid-template-columns:1fr}
  .lines{gap:4px}.lines span{margin-bottom:14px}
  .feature{padding:20px}
  .top{position:static}.top .wrap{padding-top:10px;padding-bottom:10px}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

function Links({ p }) {
  return (
    <div className="links">
      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live site</a>}
      <a href={p.github} target="_blank" rel="noopener noreferrer">Source code</a>
    </div>
  );
}

/* A small taste of the featured project: split an amount to the exact paisa */
function SplitDemo() {
  const [amount, setAmount] = useState("2400");
  const [people, setPeople] = useState(3);
  const paise = Math.round(Math.max(0, Number(amount) || 0) * 100);
  const shares = Array.from(
    { length: people },
    (_, i) => (Math.floor(paise / people) + (i < paise % people ? 1 : 0)) / 100,
  );
  return (
    <div className="split">
      <h3>Try an equal split</h3>
      <label>
        Bill amount (₹)
        <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <label>
        People: {people}
        <input type="range" min="2" max="6" value={people} onChange={(e) => setPeople(Number(e.target.value))} />
      </label>
      {shares.map((v, i) => (
        <div className="share" key={i}>
          <span>Person {i + 1}</span>
          <strong>₹{v.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [allProjects, setAllProjects] = useState(false);
  const [filter, setFilter] = useState("Kaggle");
  const [status, setStatus] = useState("");
  const [first, ...rest] = PROJECTS;
  const projects = allProjects ? rest : rest.slice(0, 3);
  const certs = filter === "All" ? CERTS : CERTS.filter((c) => c.platform === filter);

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("Sending…");
    const body = new FormData(form);
    body.append("access_key", "9b19d9ea-91a4-4a42-93b5-e81cf6bcf09e");
    body.append("subject", "New portfolio contact message");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const data = await res.json();
      if (!data.success) throw new Error();
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus("Message not sent. Please email rakshitsoni@gmail.com instead.");
    }
  };

  return (
    <div className={dark ? "rs dark" : "rs"}>
      <style>{CSS}</style>
      <header className="top">
        <div className="wrap">
          <strong>Rakshit Soni</strong>
          <nav>
            {NAV.map((n) => (
              <a key={n} href={"#" + n.toLowerCase()}>{n}</a>
            ))}
          </nav>
          <button className="btn" aria-pressed={dark} onClick={() => setDark(!dark)}>
            {dark ? <FaSun /> : <FaMoon />} {dark ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main>
        <div className="wrap hero">
          <div>
            <h1>Rakshit R Soni</h1>
            <p className="lead">
              Full stack developer in Ahmedabad. I build web and mobile apps with
              MERN, Java Spring Boot and Flutter.
            </p>
            <div className="row">
              <a className="btn solid" href="#projects">See my projects</a>
              <a className="btn" href={RESUME} download><FaDownload /> Download resume</a>
            </div>
          </div>
          <img className="photo" src="/Rakshit.webp" alt="Rakshit Soni" />
        </div>

        <dl className="wrap facts">
          <div><dt>Looking for</dt><dd>Internship or fresher role</dd></div>
          <div><dt>Available</dt><dd>Immediately, remote or Ahmedabad</dd></div>
          <div><dt>Studying</dt><dd>MCA at GLS University, to 2027</dd></div>
          <div><dt>LeetCode</dt><dd>357+ solved, rating 1416</dd></div>
        </dl>

        <section id="projects" className="sec">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="feature">
              <div>
                <div className="thumb big">
                  <ProjectPreview type={first.preview} color={first.color} />
                </div>
                <h3>{first.title}</h3>
                <p>{first.desc}</p>
                <p className="tech">{first.tech.join(", ")}</p>
                <Links p={first} />
              </div>
              <SplitDemo />
            </div>
            <div className="list">
              {projects.map((p) => (
                <article className="item" key={p.title}>
                  <div>
                    <div className="thumb" role="img" aria-label={`${p.title} preview`}>
                      <ProjectPreview type={p.preview} color={p.color} />
                    </div>
                    <h3>{p.title}</h3>
                    <p className="tech">{p.tech.join(", ")}</p>
                  </div>
                  <div>
                    <p>{p.desc}</p>
                    <Links p={p} />
                  </div>
                </article>
              ))}
            </div>
            <div className="row">
              <button className="btn" onClick={() => setAllProjects(!allProjects)}>
                {allProjects ? "Show fewer projects" : `Show all ${PROJECTS.length} projects`}
              </button>
            </div>
          </div>
        </section>

        <section id="skills" className="sec alt">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="lines">
              {SKILLS.map((g) => (
                <React.Fragment key={g.cat}>
                  <strong>{g.cat}</strong>
                  <span>{g.items.map((i) => i.name).join(", ")}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="sec">
          <div className="wrap">
            <h2>Education and project history</h2>
            <ol className="time">
              {[...TIMELINE].reverse().filter((t) => !t.current).map((t) => (
                <li key={t.title}>
                  <strong>{t.year}</strong>
                  <div>
                    <h3>{t.title}</h3>
                    <p className="muted">{t.sub}</p>
                    <p>{t.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="certificates" className="sec alt">
          <div className="wrap">
            <h2>Certificates and badges</h2>
            <div className="chips">
              {[...PLATFORMS, "All"].map((p) => (
                <button key={p} className="chip" aria-pressed={filter === p} onClick={() => setFilter(p)}>
                  {p} ({p === "All" ? CERTS.length : CERTS.filter((c) => c.platform === p).length})
                </button>
              ))}
            </div>
            <div className="certs">
              {certs.map((c) => (
                <a className="cert" key={c.platform + c.name} href={c.link} target="_blank" rel="noopener noreferrer">
                  <i style={{ color: c.platformColor }}>{c.platform === "Kaggle" ? c.icon : c.platformIcon}</i>
                  <span>{c.name}<small>{c.platform}</small></span>
                </a>
              ))}
            </div>
            {filter === "Kaggle" && (
              <a href={KAGGLE_URL} target="_blank" rel="noopener noreferrer">View my Kaggle profile</a>
            )}
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="wrap two">
            <div>
              <h2>Contact me</h2>
              <p><a href="mailto:rakshitsoni@gmail.com">rakshitsoni@gmail.com</a></p>
              <p><a href="tel:+919638257457">+91 9638257457</a></p>
              <div className="row">
                {SOCIAL.map((x) => (
                  <a key={x.label} href={x.url} target="_blank" rel="noopener noreferrer">{x.label}</a>
                ))}
              </div>
            </div>
            <form className="form" onSubmit={send}>
              <input name="name" required placeholder="Your name" aria-label="Your name" />
              <input name="email" type="email" required placeholder="Your email" aria-label="Your email" />
              <textarea name="message" rows={4} required placeholder="Your message" aria-label="Your message" />
              <button className="btn solid" type="submit" disabled={status === "Sending…"}>Send message</button>
              <p role="status">{status}</p>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}










