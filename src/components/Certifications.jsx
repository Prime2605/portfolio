import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BackButton } from './ui/BackButton'
import { ShareButton } from './ui/ShareButton'
import { 
  FaAward, 
  FaTimes,
  FaExpand, 
  FaExternalLinkAlt,
  FaTrophy,
  FaMedal,
  FaLaptopCode,
  FaCode,
  FaTerminal,
  FaRocket,
  FaCertificate,
  FaCheckCircle,
  FaGlobe,
  FaMicrochip,
  FaPython,
  FaBolt,
  FaRobot,
  FaBrain,
  FaPlug,
  FaBalanceScale,
  FaKeyboard,
  FaPuzzlePiece,
  FaWrench,
  FaFileAlt,
  FaBriefcase,
  FaCalendarAlt,
  FaTag
} from 'react-icons/fa'
import { SiGoogle } from 'react-icons/si'
import { InteractiveHoverButton } from './ui/InteractiveHoverButton'

const certIcons = {
  '🏆': <FaTrophy />,
  '🏅': <FaMedal />,
  '💻': <FaLaptopCode />,
  '⚔️': <FaCode />,
  '🚀': <FaRocket />,
  '👁️': <FaCode />,
  '🎖️': <FaMedal />,
  '📜': <FaCertificate />,
  '📈': <FaCheckCircle />,
  '🌐': <FaGlobe />,
  '🖲️': <FaMicrochip />,
  '🔬': <FaMicrochip />,
  '🐍': <FaPython />,
  'C': <FaTerminal />,
  '⚡': <FaBolt />,
  '🏕️': <FaCode />,
  '🤖': <FaRobot />,
  '🧠': <FaBrain />,
  '🔌': <FaPlug />,
  '⚖️': <FaBalanceScale />,
  '🌍': <FaGlobe />,
  '🥈': <FaAward />,
  '⌨️': <FaKeyboard />,
  '🧩': <FaPuzzlePiece />,
  '🛠️': <FaWrench />,
  '📄': <FaFileAlt />,
  '✨': <FaCheckCircle />,
  '💼': <FaBriefcase />,
}

const getCertIcon = (emoji) => {
  return certIcons[emoji] || <FaAward />
}


const baseCertificationsData = [
  // Hackathons (Priority: 1st, Semifinalist, Others)
  {
    id: '1ex-bRTYKIBCGbzYD1q3djoCazmtZiNuA',
    category: 'Hackathons',
    title: 'Certificate of Achievement',
    event: 'Smart Campus Hackathon\'26',
    issuer: 'Government College of Engineering, Erode',
    subIssuer: 'First Prize 🏆',
    date: 'Jan 30, 2026',
    color: '#d4af37',
    emoji: '🏆',
    tags: ['Hackathon', 'CSE', 'First Prize'],
    description: 'Secured the First Prize in the Smart Campus Hackathon\'26 conducted by the Department of Computer Science and Engineering, Government College of Engineering, Erode, on January 30, 2026. Signed by Dr. A. Kavitha (HOD) and Dr. A. Saradha (Principal).'
  },
  { 
    id: '1dZX4n7jC2ZFaCGFymZbceHyMnahZYii4', 
    category: 'Hackathons', 
    title: 'Certificate of Merit', 
    event: 'CONVOLVE 4.0 - Generative AI Track', 
    issuer: 'IIT Guwahati', 
    subIssuer: 'Semi-Finalist', 
    date: 'Jan – Feb 2026', 
    color: '#0ea5e9', 
    emoji: '🏅', 
    tags: ['GenAI', 'Merit', 'Semi-Finalist'],
    description: 'Recognized as a Semi-Finalist in the Generative AI Track of CONVOLVE 4.0, a Pan-IIT hackathon organized by IIT Guwahati.'
  },
  { 
    id: '1vFpe6m2WvwHcEw-QWZaUGP4Pccv0tue2', 
    category: 'Hackathons', 
    title: 'Certificate of Participation', 
    event: 'Byte Quest AI Vibe Coding Challenge', 
    issuer: 'Ramdeobaba University', 
    subIssuer: '24 Hrs Hackathon', 
    date: '2026', 
    color: '#10b981', 
    emoji: '💻', 
    tags: ['24Hrs', 'AI Coding'],
    description: 'Participated in the 24-hour Byte Quest AI Vibe Coding Challenge hosted by Ramdeobaba University, building AI-focused solutions under time constraints.'
  },
  { 
    id: '1eIqQhZ7Q4_BOp21ehkyyJgAlT4kbjMKm', 
    category: 'Hackathons', 
    title: 'Certificate of Participation', 
    event: 'Kurukshetra\'26 - K!ODE WARS', 
    issuer: 'Anna University (CEG)', 
    subIssuer: '', 
    date: '2026', 
    color: '#a855f7', 
    emoji: '⚔️', 
    tags: ['Coding', 'Algorithms'],
    description: 'Competed in K!ODE WARS, a competitive algorithms and coding contest during Kurukshetra\'26, the international techno-management festival of CEG, Anna University.'
  },
  { 
    id: '1v2Ar-J6n2U_fnqZnIG5rHuDyPYTzgFbD', 
    category: 'Hackathons', 
    title: 'Certificate of Participation', 
    event: 'Conscientia 2025 - HACKORBITAL', 
    issuer: 'IIST', 
    subIssuer: '', 
    date: 'Oct 16 – 19, 2025', 
    color: '#14b8a6', 
    emoji: '🚀', 
    tags: ['Space Tech', 'Hackathon'],
    description: 'Participated in HACKORBITAL, a space-tech and core engineering hackathon organized during Conscientia 2025 by IIST (Indian Institute of Space Science and Technology).'
  },
  { 
    id: '1nJS1qGl6cquIWtiPnU2IZANp4ekJk_Nq', 
    category: 'Hackathons', 
    title: 'Certificate of Participation', 
    event: 'CodeFest\'26 - Vista', 
    issuer: 'IIT Varanasi (BHU)', 
    subIssuer: 'Unstop', 
    date: '2026', 
    color: '#3b82f6', 
    emoji: '👁️', 
    tags: ['CodeFest', 'IIT BHU'],
    description: 'Participated in Vista, a competitive coding and development track of CodeFest\'26 organized by IIT Varanasi (BHU) on Unstop.'
  },
  { 
    id: '1Trs7yUzWmyB4WZTqX5WSMPjCI05u_yCc', 
    category: 'Hackathons', 
    title: 'Certificate of Participation', 
    event: 'Devcation Delhi 2026', 
    issuer: 'Google Developer Groups', 
    subIssuer: 'IGDTUW × IITD', 
    date: '2026', 
    color: '#7c3aed', 
    emoji: '🎖️', 
    tags: ['GDG', 'Google', 'Delhi'],
    description: 'Participated in Devcation Delhi 2026, a hackathon organized by Google Developer Groups in collaboration with IGDTUW and IIT Delhi.'
  },
  { 
    id: '1K3TXgkwyfwqGvkZho8smKSFUNtEyoUw8', 
    category: 'Hackathons', 
    title: 'Certificate of Participation', 
    event: 'BITBOX 6.0', 
    issuer: 'Google Developer Groups', 
    subIssuer: 'JIIT Noida', 
    date: 'Apr 18, 2026', 
    color: '#4285F4', 
    emoji: '💻', 
    tags: ['Hackathon', 'GDG', 'Coding'],
    description: 'Successfully participated in BITBOX 6.0, a 12-hour hackathon conducted by Google Developers Group on campus at Jaypee Institute of Information Technology, Sector-128, Noida. Event coordination led by Dr. Anubhuti Roda Mohindra, Prof. Shikha Mehta, and Dr. Neeraj Pathak.'
  },
  {
    id: '11MUPrif_XkTJitDEAOvue3jXKtqUpNte',
    category: 'Hackathons',
    title: 'Certificate of Participation',
    event: 'Prince iSolve Hack',
    issuer: 'Prince Shri Venkateshwara Padmavathy Eng. College',
    subIssuer: 'Unstop',
    date: '2026',
    color: '#8b5cf6',
    emoji: '💻',
    tags: ['iSolve', 'Hackathon', 'Unstop'],
    description: 'Participated in the Prince iSolve Hack hackathon organized by Prince Shri Venkateshwara Padmavathy Engineering College (PSVPEC), Chennai, Tamil Nadu, hosted on Unstop.'
  },
  {
    id: '1_htQ0kTBuCuqUecnE2fQy1rKknS-lgvB',
    category: 'Hackathons',
    title: 'Certificate of Participation',
    event: 'Bitwars 3.0 - Offline Competitive Coding',
    issuer: 'VIT Chennai',
    subIssuer: 'Unstop',
    date: '2026',
    color: '#3b82f6',
    emoji: '⚔️',
    tags: ['Competitive Coding', 'VIT', 'Algorithms'],
    description: 'Participated in Bitwars 3.0, South India\'s Premier Offline Competitive Coding Event organized by Vellore Institute of Technology (VIT), Chennai, on Unstop.'
  },
  {
    id: '1PevDeLkbL9FacmzEI6vKRl-fZ5BXEdKF',
    category: 'Hackathons',
    title: 'Certificate of Participation',
    event: 'CodeFest\'26 - Vista',
    issuer: 'IIT (BHU) Varanasi',
    subIssuer: 'Dept of CSE',
    date: '2026',
    color: '#3b82f6',
    emoji: '👁️',
    tags: ['CodeFest', 'IIT BHU', 'Coding'],
    description: 'Recognized for outstanding performance in the Vista Event of Codefest\'26, the annual national coding festival organized by the Department of Computer Science and Engineering, IIT (BHU) Varanasi.'
  },
  {
    id: '1M2DNg_pNrsU9YLdHAH_ffF7ztBnoRPF8',
    category: 'Hackathons',
    title: 'Certificate of Participation',
    event: 'CodeKshetra Coding Contest',
    issuer: 'CodeKshetra',
    subIssuer: 'Coding Contest',
    date: 'Apr 18, 2026',
    color: '#10b981',
    emoji: '💻',
    tags: ['Coding Contest', 'Algorithms', 'Speed Coding'],
    description: 'Successfully participated in the CodeKshetra Coding Contest on 18th April 2026, demonstrating a strong commitment to learning and competitive algorithms problem-solving.'
  },
  {
    id: '1I1nFw6Qjppf7clrV7IUYNM_U--PVLNAe',
    category: 'Hackathons',
    title: 'Certificate of Participation',
    event: 'National Cloud Innovation Challenge',
    issuer: '3SVK, Hyderabad',
    subIssuer: 'Cloud Hackathon',
    date: 'Apr 30, 2026',
    color: '#0ea5e9',
    emoji: '☁️',
    tags: ['Cloud', 'Hackathon', '3SVK'],
    description: 'Participated in Season 1 of the National Cloud Innovation Challenge (India\'s Largest Student Cloud Hackathon) organized by 3SVK, Hyderabad, engaging over 2,000+ developers across India.'
  },
  {
    id: 'hackathon-enginow',
    imageExt: 'jpg',
    category: 'Hackathons',
    title: 'Certificate of Participation',
    event: 'Open Source Hackathon',
    issuer: 'Enginow',
    subIssuer: 'Government College of Engineering, Erode',
    date: '2026',
    color: '#09090b',
    emoji: '💻',
    tags: ['Open Source', 'Hackathon', 'Enginow'],
    description: 'Participated in the Open Source Hackathon organized by Enginow, representing Government College of Engineering, Erode (with QR verification).'
  },
  
  // Courses (Priority: NPTEL / Gov, Private)
  {
    id: '1bWkTq-_emK-IO1lweK9Ij7NtUETxL2bA',
    category: 'Courses',
    title: 'Elite NPTEL Online Certification',
    event: 'NPTEL - Digital Design with Verilog',
    issuer: 'IIT Guwahati',
    subIssuer: 'NPTEL (Score: 62%)',
    date: 'Jan – Apr 2026',
    color: '#0ea5e9',
    emoji: '📜',
    tags: ['Verilog', 'Digital Design', 'IIT'],
    description: 'Awarded Elite NPTEL Online Certification (funded by the MoE, Govt. of India) for successfully completing the 12-week course "Digital Design with Verilog" conducted by IIT Guwahati, scoring 62%. Roll No: NPTEL26CS24S1264900905.'
  },
  { 
    id: '13PYJYnI8NKImTvABLAXgZLh3lAgAeczU', 
    category: 'Courses', 
    title: 'Certificate of Achievement', 
    event: 'Employability Skills', 
    issuer: 'Naan Mudhalvan Scheme', 
    subIssuer: 'TN Skill Development', 
    date: '2025', 
    color: '#d946ef', 
    emoji: '📈', 
    tags: ['Soft Skills', 'Government'],
    description: 'Awarded a Certificate of Achievement in Employability Skills by Naan Mudhalvan Scheme, a TN Skill Development Initiative.'
  },
  { 
    id: '11lKSwl7u-l9MuRsM_9CAP1bE-fkdI-d3', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Networking Basics', 
    issuer: 'Cisco Networking Academy', 
    subIssuer: '', 
    date: 'Jul 8, 2025', 
    color: '#0284c7', 
    emoji: '🌐', 
    tags: ['Networking', 'Cisco'],
    description: 'Completed the Networking Basics certification course by Cisco Networking Academy, covering fundamental network protocols and architectures.'
  },
  { 
    id: '1Mhd2kJh3Ck3LFwmKi4Shvy4-jrSotXLt', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Semiconductors - VLSI & Embedded Systems', 
    issuer: 'Maven Silicon', 
    subIssuer: '', 
    date: 'Jun 6, 2025', 
    color: '#ea580c', 
    emoji: '🖲️', 
    tags: ['VLSI', 'Semiconductors'],
    description: 'Successfully completed VLSI and Embedded Systems training from Maven Silicon, focusing on chip design principles and architectures.'
  },
  { 
    id: '1p253OxTv8I-xKxW2kLGBynjzIk5-LxRi', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Electronics - Nanoelectronics', 
    issuer: 'Cursa', 
    subIssuer: '', 
    date: 'Oct 7, 2025', 
    color: '#059669', 
    emoji: '🔬', 
    tags: ['Nanoelectronics', 'Online Course'],
    description: 'Completed the online course on Nanoelectronics by Cursa, studying nanoscale solid-state devices and semiconductor physics.'
  },
  { 
    id: '1wHtA88evTo25yOpd2GNKsZzabWGqIMKn', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Basics of Python', 
    issuer: 'Infosys Springboard', 
    subIssuer: '', 
    date: 'Apr 13, 2025', 
    color: '#ca8a04', 
    emoji: '🐍', 
    tags: ['Python', 'Programming'],
    description: 'Completed the Python programming course by Infosys Springboard, mastering coding logic, data structures, and scripting basics.'
  },
  { 
    id: '1iGb4-e7J9iD4I8cIE2TAiGcvL_iIMx3R', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Programming in C', 
    issuer: 'Infosys Springboard', 
    subIssuer: '', 
    date: '2023', 
    color: '#2563eb', 
    emoji: 'C', 
    tags: ['C Programming', 'Basics'],
    description: 'Completed the C programming course by Infosys Springboard, learning compiler directives, pointers, and memory management.'
  },
  { 
    id: '15uCpmj0FuC934kR7sLVJScsDcOM8wRkP', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Explore Electrical Eng. Job Simulation', 
    issuer: 'Forage / GE Aerospace', 
    subIssuer: '', 
    date: '2025', 
    color: '#0f766e', 
    emoji: '⚡', 
    tags: ['Electrical', 'Simulation'],
    description: 'Completed the job simulation program for electrical engineering organized by GE Aerospace through Forage, working on aircraft power systems.'
  },
  { 
    id: '1xFsYn3jE6jxumdCkFrcd_KXh7maqjjFZ', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'Python Bootcamp', 
    issuer: 'Lets Upgrade', 
    subIssuer: 'NSDC & GDG MAD', 
    date: 'May 21 – 23, 2025', 
    color: '#eab308', 
    emoji: '🏕️', 
    tags: ['Bootcamp', 'Python'],
    description: 'Participated in the Python Bootcamp organized by Lets Upgrade in collaboration with NSDC and GDG MAD.'
  },
  { 
    id: '1gmBOeLgC8Yl4tz2coTeriBVHnwXGwjEl', 
    category: 'Courses', 
    title: 'Certificate of Completion', 
    event: 'GenAI 101: Socratic AI Tutor Essentials', 
    issuer: 'Lets Upgrade', 
    subIssuer: 'NSDC & GDG MAD', 
    date: 'Feb 7, 2026', 
    color: '#8b5cf6', 
    emoji: '🤖', 
    tags: ['GenAI', 'Course'],
    description: 'Completed the GenAI 101: Socratic AI Tutor Essentials course by Lets Upgrade, learning prompt engineering and LLM application frameworks.'
  },
  {
    id: '1_ajucDz_vJa4hpxMQ6LLWp7Ul7aDSaYp',
    category: 'Courses',
    title: 'Certificate of Completion',
    event: 'Generative AI Mastermind',
    issuer: 'Outskill',
    subIssuer: 'Vaibhav Sisinty',
    date: '2026',
    color: '#a855f7',
    emoji: '🤖',
    tags: ['Generative AI', 'AI Tools', 'Mastermind'],
    description: 'Successfully completed the Generative AI Mastermind course by Outskill, covering advanced prompt engineering, AI productivity workflows, and LLM implementation, signed by Founder Vaibhav Sisinty.'
  },

  // Workshops (Priority: Software, VLSI)
  {
    id: 'workshop-comsol',
    category: 'Workshops',
    subCategory: 'Software',
    title: 'Certificate of Participation',
    event: 'COMSOL Multiphysics 6.4: Simulation-Driven Engineering',
    issuer: 'Indian Institute of Science (IISc)',
    subIssuer: 'Bangalore',
    date: 'Jul 2026',
    color: '#0ea5e9',
    emoji: '🤖',
    tags: ['COMSOL', 'HPC', 'AI', 'Simulation'],
    imageExt: 'jpeg',
    description: 'Participated in COMSOL Multiphysics 6.4: Simulation-Driven Engineering with HPC, CUDA & AI organised by Indian Institute of Science (IISc), Bangalore.'
  },
  {
    id: 'workshop-vlsi',
    category: 'Workshops',
    subCategory: 'VLSI',
    title: 'Certificate of Participation',
    event: 'VLSI Design and Verification',
    issuer: 'Nandha Engineering College',
    subIssuer: 'Workshop',
    date: 'Jun 8 - 12, 2026',
    color: '#10b981',
    emoji: '🔌',
    tags: ['VLSI', 'Electronics', 'Design', 'Hardware'],
    imageExt: 'jpeg',
    description: 'Participated in a Five Days National Level Workshop on VLSI Design and Verification organized by Nandha Engineering College.'
  },
  { 
    id: '14Ih98vYjm8mlC-yhLxw7CEZNIt8B5oKW', 
    category: 'Workshops', 
    subCategory: 'Software',
    title: 'Certificate of Completion', 
    event: 'AI Tools and ChatGPT Workshop', 
    issuer: 'Be 10X', 
    subIssuer: 'AI Tools Workshop', 
    date: '2026', 
    color: '#fbbf24', 
    emoji: '🧠', 
    tags: ['AI Tools', 'ChatGPT', 'AI Productivity'],
    description: 'Completed the AI Tools and ChatGPT Workshop. Trained to create presentations using AI in under 5 minutes, analyze data in under 30 minutes, and code/debug using AI in under 10 minutes.'
  },
  {
    id: '1SzSvvalT-9MVUpexmEFYd-NcM7RqtJic',
    category: 'Workshops',
    subCategory: 'Software',
    title: 'Certificate of Completion',
    event: 'Full Stack Web Development Workshop',
    issuer: 'Jobaaj Learnings',
    subIssuer: 'Jobaaj Group',
    date: 'May 14, 2026',
    color: '#ec4899',
    emoji: '🌐',
    tags: ['Web Dev', 'Full Stack', 'Workshop'],
    description: 'Successfully completed the Full Stack Web Development Workshop organized by Jobaaj Learnings, covering modern web architectures and development practices. ID: ATNQX108468.'
  },
  { 
    id: '1jdgn5zAGoJRKyUwcA9HrtZVWysQ0M9e3', 
    category: 'Workshops', 
    subCategory: 'VLSI',
    title: 'Certificate of Participation', 
    event: 'Semiconductors & VLSI Design', 
    issuer: 'Edu Fabrica', 
    subIssuer: '', 
    date: 'Feb 7 – 8, 2026', 
    color: '#dc2626', 
    emoji: '🖥️', 
    tags: ['Workshop', 'Hardware'],
    description: 'Completed the Semiconductors and VLSI Design workshop by Edu Fabrica, gaining hands-on exposure to digital VLSI layout.'
  },
  { 
    id: '1Zq7L_2ZDxCzxBk7059DR-JEJ-7iUPWa-', 
    category: 'Workshops', 
    subCategory: 'VLSI',
    title: 'Workshop Certificate of Participation', 
    event: 'Two-Day Workshop on VLSI Design and Semiconductor Industry', 
    issuer: 'ChipXpert Technologies', 
    subIssuer: 'ID: CXVLSI-MAY26-1668', 
    date: 'May 30 – 31, 2026', 
    color: '#f97316', 
    emoji: '🖲️', 
    tags: ['VLSI', 'Semiconductors', 'Hardware'],
    description: 'Participated in the Two-Day Workshop on VLSI Design and Semiconductor Industry organized by ChipXpert Technologies Private Limited. Certificate ID: CXVLSI-MAY26-1668. Signed by Kairamkonda Shivakrishna (Managing Director).'
  },
  {
    id: 'workshop-maven-silicon',
    imageExt: 'jpg',
    category: 'Workshops',
    subCategory: 'VLSI',
    title: 'Certificate of Participation',
    event: 'Building a Large-Scale Career in the AI-Powered Semiconductor Industry',
    issuer: 'Maven Silicon',
    subIssuer: 'Offline Workshop • Chennai',
    date: 'Jul 25, 2026',
    color: '#10b981',
    emoji: '🖲️',
    tags: ['VLSI', 'Semiconductors', 'SoC', 'AI'],
    description: 'Participated in the Free Offline Workshop on "Building a Large-Scale Career in the AI-Powered Semiconductor Industry" organised by Maven Silicon Softech Pvt. Ltd. at Adyar, Chennai on July 25, 2026. Signed by Sivakumar PR (Founder & CEO, Maven Silicon).'
  },
  {
    id: 'workshop-iitm-riscv',
    imageExt: 'jpg',
    category: 'Workshops',
    subCategory: 'VLSI',
    title: 'Certificate of Participation',
    event: 'Dependable Computing: A RISC-V Perspective (3rd DIR-V Symposium 2026)',
    issuer: 'Indian Institute of Technology Madras (IIT Madras)',
    subIssuer: 'NXP Semiconductors & Vyoma Systems • IITM Pravartak / MeitY',
    date: 'Jul 31, 2026',
    color: '#09090b',
    emoji: '🖲️',
    tags: ['RISC-V', 'VLSI', 'IIT Madras', 'Dependable Computing'],
    description: 'Successfully participated in the workshop on "Dependable Computing: A RISC-V Perspective", held as part of the 3rd Digital India RISC-V (DIR-V) Symposium 2026 on 31 July 2026 at IIT Madras (IITM Pravartak / MeitY). Organized by NXP Semiconductors & Vyoma Systems, focusing on dependable computing principles, RISC-V architecture, and secure, reliable computing systems. Signed by Prof. V. Kamakoti (Director, IIT Madras).'
  },
  {
    id: 'workshop-nit-durgapur-vlsi',
    imageExt: 'jpg',
    category: 'Workshops',
    subCategory: 'VLSI',
    title: 'Certificate of Participation',
    event: 'Two-Day VLSI Workshop (Basics of VLSI)',
    issuer: 'NIT Durgapur (CCA R&D Cell)',
    subIssuer: 'Research & Development Cell, Centre for Cognitive Activities',
    date: '2026',
    color: '#09090b',
    emoji: '🖲️',
    tags: ['VLSI', 'NIT Durgapur', 'Hardware', 'Workshop'],
    description: 'Successfully attended a Two-Day VLSI Workshop covering the Basics of VLSI conducted by the Research and Development Cell, Centre for Cognitive Activities (CCA), National Institute of Technology, Durgapur. Signed by Dr. Rajat Mahapatra (Faculty Advisor, CCA), Deepika Reddy (Innovation Head RnD, CCA), and Srijan Pramanik (Executive Member, CCA).'
  },
  
  // Internships
  {
    id: 'internship-v2v-cert',
    imageExt: 'jpg',
    category: 'Internships',
    title: 'Project Completion Certificate & Letter of Recommendation',
    event: 'Junior Research Intern — StealthX Anti-Radar Drone System',
    issuer: 'V2V Tech (Vision To Value Technologies)',
    subIssuer: 'MSME ID: UDYAM-TN-25-0056945 • Issued Dec 22, 2026',
    date: 'Jun 21 – Dec 21, 2026',
    color: '#09090b',
    emoji: '💼',
    tags: ['Research Intern', 'Power Systems', 'Anti-Radar Drone', 'Testing & Validation'],
    description: 'Completed a 6-month internship as Junior Research Intern on the StealthX (STX) Advanced Anti-Radar Drone System at V2V Tech. Focused on Power Systems (power management, energy optimization, efficient power distribution, battery management, and stable operation of electronic subsystems) alongside testing, validation, and engineering support. Awarded a Project Completion Certificate and Letter of Recommendation signed by V. Sivaramireddy (Co-Founder & CTO) and Arun Sekar (Founder & CEO).',
    documents: [
      { label: 'Project Completion Certificate', url: '/certs/internship-v2v-cert.jpg?v=1' },
      { label: 'Letter of Recommendation', url: '/certs/internship-v2v-lor.jpg?v=1' },
    ],
  },
  {
    id: 'internship-nielit-vlsi',
    imageExt: 'jpg',
    category: 'Internships',
    title: 'Certificate of Internship — Grade S (80%+)',
    event: 'VLSI Design Flow (RTL to GDS-II)',
    issuer: 'NIELIT CoE Noida (MeitY, Govt. of India)',
    subIssuer: 'Cert No: NIELIT/NOI/OL/B67/36891 • 06 Weeks / 90 Hours',
    date: 'Jun 9 – Jul 27, 2026',
    color: '#09090b',
    emoji: '🖲️',
    tags: ['VLSI', 'RTL to GDS-II', 'Verilog', 'Yosys', 'OpenSTA', 'Magic'],
    description: 'Completed the 06 Weeks / 90 hours online Internship Program on VLSI Design Flow (RTL to GDS-II) from 09.06.2026 to 27.07.2026 conducted by National Institute of Electronics and Information Technology (NIELIT), CoE Noida (MeitY, Govt. of India) with Grade S (80% and above). Curriculum: Overview of VLSI Design Flow, Hardware Modeling, Verilog (Icarus Verilog), RTL Synthesis (YOSYS), Static Timing Analysis (OpenSTA), Physical Design, Floorplanning, Clock Tree Synthesis, Routing, and Layout Design (Magic Tool). Issued 01.08.2026; digitally signed by Shameem Khan (Officer-in-charge) & Program Coordinator.'
  },
  { 
    id: '1A5UF4Vs1HKMvMZNEeTlWPLm-d8mczyzF', 
    category: 'Internships', 
    title: 'Certificate of Internship — No. 053229', 
    event: 'Industrial Based Embedded Systems with IoT', 
    issuer: 'NSIC Technical Services Centre, Chennai', 
    subIssuer: 'A Govt. of India Enterprise • Cert No: 053229', 
    date: 'Jul 14 – 28, 2025', 
    color: '#09090b', 
    emoji: '🔌', 
    tags: ['Embedded Systems', 'IoT', 'Arduino', 'Proteus PCB'],
    description: 'Completed a two-week Internship Training on "Industrial Based Embedded Systems with IoT" (14.07.2025 to 28.07.2025) at NSIC Technical Services Centre, The National Small Industries Corporation Limited (A Govt. of India Enterprise), Sector B-24, Guindy Industrial Estate, Ekkaduthangal, Chennai – 600032. Hands-on work covered Proteus 3D PCB design, perfboard circuit soldering, and Arduino/Ultrasonic IoT interfacing. Certificate No. 053229, issued 28.07.2025; signed by Head of Training & Head of Centre.'
  },

  // Quiz
  { 
    id: '1H53l1-TWBtwFWw796zJVyUdQzkPlhpni', 
    category: 'Quiz', 
    title: 'Certificate of Participation', 
    event: 'National Level E-Quiz on World Intellectual Property Day 2026', 
    issuer: 'Guru Nanak College (Autonomous)', 
    subIssuer: 'Scored 90/100', 
    date: 'Apr 28, 2026', 
    color: '#10b981', 
    emoji: '⚖️', 
    tags: ['IPR Cell', 'Intellectual Property', 'Quiz'],
    description: 'Scored 90/100 in the National Level E-Quiz to commemorate World Intellectual Property Day 2026, organized by the Intellectual Property Rights Cell in association with the Guru Nanak Centre for Innovation, Incubation, Entrepreneurship & Startups of Guru Nanak College (Autonomous), Guru Nanak Salai, Velachery, Chennai – 600042, held on 28/04/2026. Signed by Dr. Mahendrakumar M., Dr. R. Rajini Surendranath, and Dr. R.M. Elilarasi.'
  },
  {
    id: '1T8Zio4WfzENAEJCzXEk5v_TZB_dV09yn',
    category: 'Quiz',
    title: 'Certificate of Participation',
    event: 'ML SPARK Machine Learning Challenge Quiz',
    issuer: 'University of Hyderabad',
    subIssuer: 'School of Management Studies',
    date: '2026',
    color: '#10b981',
    emoji: '🧠', 
    tags: ['Machine Learning', 'Quiz', 'Unstop'],
    description: 'Participated in the MCQ Quiz Competition of the ML SPARK Machine Learning Challenge organized by the School of Management Studies (SMS), University of Hyderabad, on the Unstop platform.'
  },
  {
    id: '1ZQaTQt6y_KjUtkNzyhScY0qtEJgtRler',
    category: 'Quiz',
    title: 'Certificate of Participation',
    event: 'Earth Day Quiz Competition 2026',
    issuer: 'ISTE Student Chapter',
    subIssuer: 'Unstop',
    date: '2026',
    color: '#22c55e',
    emoji: '🌍',
    tags: ['Earth Day', 'Quiz', 'ISTE'],
    description: 'Participated in the Earth Day Quiz Competition 2026, organized by the ISTE Student Chapter at Government College of Engineering, Erode, on Unstop.'
  },

  // Others
  { 
    id: '1Xc-mDE0YDTIVCnEBaVjgP6tOWiwRoftV', 
    category: 'Others', 
    title: 'Certificate of Appreciation', 
    event: 'Kalloori Kalai Thiruvizha - Science Exhb.', 
    issuer: 'Govt of Tamil Nadu', 
    subIssuer: '2nd Position', 
    date: '2025', 
    color: '#eab308', 
    emoji: '🥈', 
    tags: ['Exhibition', 'Science', '2nd Place'],
    description: 'Awarded 2nd Position in the state-level Science Exhibition during Kalloori Kalai Thiruvizha organized by the Government of Tamil Nadu.'
  },
  { 
    id: '1CIevT824g2PeKq--9QDFYH91RC8KAQmX', 
    category: 'Others', 
    title: 'Certificate of Participation', 
    event: 'ELECT-ERA\'26 - TYPING ARENA', 
    issuer: 'Coimbatore Institute of Technology', 
    subIssuer: '', 
    date: '2026', 
    color: '#8b5cf6', 
    emoji: '⌨️', 
    tags: ['Typing', 'Symposium'],
    description: 'Participated in the Typing Arena contest during ELECT-ERA\'26, a technical symposium at Coimbatore Institute of Technology.'
  },
  { 
    id: '1MqeiKsJ4MrCwwSNpQdCGeRJqGvOyV7Tb', 
    category: 'Others', 
    title: 'Certificate of Participation', 
    event: 'Kurukshetra\'26 - STEAM QUEST', 
    issuer: 'Anna University (CEG)', 
    subIssuer: '', 
    date: '2026', 
    color: '#f97316', 
    emoji: '🧩', 
    tags: ['STEAM', 'Techno-Management'],
    description: 'Participated in the STEAM QUEST competition at Kurukshetra\'26, CEG, Anna University.'
  },
  { 
    id: '1FcIO1JbiWeqyHtNl5_Uoh3YZjjbJ8Yga', 
    category: 'Others', 
    title: 'Certificate of Participation', 
    event: 'ELECT-ERA\'26 - CHASE AND BUILD', 
    issuer: 'Coimbatore Institute of Technology', 
    subIssuer: '', 
    date: 'Feb 6, 2026', 
    color: '#f43f5e', 
    emoji: '🛠️', 
    tags: ['Hardware', 'Symposium'],
    description: 'Participated in the Chase and Build hardware prototyping event at Coimbatore Institute of Technology\'s ELECT-ERA\'26 symposium.'
  },
  { 
    id: '13-CXBTGmug3noakvBJq4r3n3ved7DQwk', 
    category: 'Others', 
    title: 'Certificate of Participation', 
    event: 'GALAXY\'24 PHASE II - PAPER WAR', 
    issuer: 'Government College of Engineering, Erode', 
    subIssuer: '', 
    date: '2024', 
    color: '#6366f1', 
    emoji: '📄', 
    tags: ['Paper Presentation', 'Symposium'],
    description: 'Participated in the Paper War paper presentation symposium at Government College of Engineering, Erode.'
  },
  { 
    id: '1dwC1QsBZyVTeq1E4ZS9dkI7keI3322fb', 
    category: 'Others', 
    title: 'Certificate of Participation', 
    event: 'Attack on Bots (Robotics)', 
    issuer: 'NIT Tiruchi', 
    subIssuer: '', 
    date: '2025', 
    color: '#ef4444', 
    emoji: '🤖', 
    tags: ['Robotics', 'NIT'],
    description: 'Participated in the Attack on Bots robotics competition organized by NIT Trichy.'
  },
  { 
    id: '1jx_ff43Yk7cJBI9Y9dXTT-WhbL-pMoaZ', 
    category: 'Others', 
    title: 'Certificate of Completion', 
    event: 'Tech Bootcamp (AIML Track)', 
    issuer: 'Takshashila University', 
    subIssuer: 'in collaboration with Xebia', 
    date: '2026', 
    color: '#a855f7', 
    emoji: '🤖', 
    tags: ['Generative AI', 'Agentic Systems', 'Bootcamp'],
    description: 'Organized by Takshashila University in collaboration with Xebia. Covering No-Code & Low-Code Applications using Generative AI, and Agentic Systems and Autonomous Workflows. Signed by Amand Sahay (CEO, Xebia), Brijesh Kohli (Head of Education, Xebia), Prof. (Dr.) Vivek Inder Kochar (VC), and Prof. (Dr.) S. Senthil (Registrar).'
  },
  {
    id: '1HLpx5TmhRjmyrBWHGMTlUXb8rnmGbkXT',
    category: 'Others',
    title: 'Certificate of Participation',
    event: 'ARIVOLIO 2K\'26',
    issuer: 'Knowledge Institute of Technology',
    subIssuer: 'Unstop',
    date: '2026',
    color: '#d946ef',
    emoji: '✨',
    tags: ['Symposium', 'Tech Fest', 'Unstop'],
    description: 'Participated in ARIVOLIO 2K\'26, a national-level technical symposium organized by the Knowledge Institute of Technology on Unstop.'
  },
  {
    id: '1372-yHvQ7JgtB3_JxabcL-Jaq6hrZklS',
    category: 'Others',
    title: 'Certificate of Participation',
    event: 'The Filter of OutThinkX',
    issuer: 'Thinksy Arena',
    subIssuer: 'Unstop',
    date: '2026',
    color: '#f97316',
    emoji: '🧩',
    tags: ['Logic', 'Challenge', 'OutThinkX'],
    description: 'Participated in "The Filter" round of OutThinkX, a logical thinking and problem-solving competition organized by Thinksy Arena on Unstop.'
  },
  {
    id: '1qFReKIYph4h3SMwbdgbuWJdBTTqnbv8B',
    category: 'Others',
    title: 'Certificate of Participation',
    event: 'Galaxy24 Phase II - EROTECT WAR',
    issuer: 'Government College of Engineering, Erode',
    subIssuer: 'Association of ECE',
    date: 'Oct 24 – 25, 2024',
    color: '#6366f1',
    emoji: '🛡️',
    tags: ['ECE', 'Galaxy24', 'Symposium'],
    description: 'Participated in the EROTECT WAR event during GALAXY24 Phase II, a national-level technical symposium organized by the Association of ECE at Government College of Engineering, Erode, on 24th and 25th October 2024.'
  },
  {
    id: '1o7Rm5mFj2vbTguAIhDq7xngT2MIjZJJL',
    category: 'Others',
    title: 'Certificate of Participation',
    event: 'Kurukshetra\'26 - Design Hack!s',
    issuer: 'Anna University (CEG)',
    subIssuer: '',
    date: '2026',
    color: '#ec4899',
    emoji: '🎨',
    tags: ['Design', 'Hackathon'],
    description: 'Participated in the Design Hack!s hackathon at Kurukshetra\'26, CEG, Anna University, developing innovative UI/UX and design concepts.'
  }
];

export const certificationsData = baseCertificationsData.map(cert => ({
  ...cert,
  driveImageUrl: `/certs/${cert.id}.${cert.imageExt || 'png'}?v=1`,
  driveId: cert.id,
  description: cert.description || (
    cert.category === 'Hackathons' ? "Demonstrated outstanding performance and technical skillset in this competitive event." :
    cert.category === 'Courses' ? "Successfully completed comprehensive coursework and practical assignments to master fundamental concepts." :
    cert.category === 'Internships' ? "Gained hands-on industry experience and tackled real-world projects during this extensive internship training." :
    "Actively engaged in collaborative activities, exhibitions, and symposiums to broaden technical boundaries."
  )
}));

const TOPIC_CONFIG = {
  courses: { category: 'Courses', tab: 'Courses', title: 'Courses' },
  hackathons: { category: 'Hackathons', tab: 'Hackathons', title: 'Hackathons' },
  quizzes: { category: 'Quiz', tab: 'Quiz', title: 'Quizzes' },
  'technical-events': { category: 'Others', tab: 'Technical Events', title: 'Technical Events' },
}

const getTopicSlug = (category) => {
  if (category === 'Courses') return 'courses'
  if (category === 'Hackathons') return 'hackathons'
  if (category === 'Quiz') return 'quizzes'
  return 'technical-events'
}

const Certifications = ({ data, limit, topic }) => {
  const certs = data || certificationsData
  const topicInfo = topic ? TOPIC_CONFIG[topic] : null
  const [activeTab, setActiveTab] = useState(topicInfo ? topicInfo.tab : 'Hackathons')
  const [activeCertificate, setActiveCertificate] = useState(null)
  const [isFullScreenImg, setIsFullScreenImg] = useState(false)

  useEffect(() => {
    if (topicInfo) {
      setActiveTab(topicInfo.tab)
    }
  }, [topic])

  useEffect(() => {
    const certId = new URLSearchParams(window.location.search).get('cert')
    if (!certId) return
    const found = certs.find((c) => c.id === certId)
    if (found) {
      setActiveTab(found.category === 'Others' ? 'Technical Events' : found.category)
      setActiveCertificate(found)
    }
  }, [certs])

  const tabs = ['Courses', 'Hackathons', 'Quiz', 'Technical Events'];
  const filteredCerts = certs.filter(cert => {
    if (topicInfo) return cert.category === topicInfo.category
    if (activeTab === 'Technical Events') return cert.category === 'Others';
    return cert.category === activeTab;
  });
  const displayedCerts = limit ? filteredCerts.slice(0, limit) : filteredCerts;

  // Lock body scroll when modal is open + close with Escape key
  useEffect(() => {
    if (!activeCertificate) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (isFullScreenImg) setIsFullScreenImg(false)
      else setActiveCertificate(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeCertificate, isFullScreenImg])

  return (
    <section className="section" id="achievements">
      <div className="section-header" data-aos="fade-right">
        <h2 className="section-title">{topicInfo ? topicInfo.title : 'Achievements'}</h2>
      </div>
      <div className="container">
        {/* 1. Category Buttons (shown only on unfiltered /achievements view) */}
        {!topicInfo && (
          <div className="cert-filters" data-aos="fade-up" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
            {tabs.map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`neo-tab-btn ${activeTab === tab ? 'active' : ''}`}
              >
                {tab === 'Quiz' ? 'Quizzes' : tab}
              </button>
            ))}
          </div>
        )}

        {/* 2. Grid of Certificate Cards */}
        <div className="cert-grid" data-aos="fade-up" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '26px',
          marginBottom: '50px',
          width: '100%'
        }}>
          {displayedCerts.length > 0 ? displayedCerts.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setActiveCertificate(cert)}
              className="cert-card neo-card-interactive"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                <span className="card-lead-icon">{getCertIcon(cert.emoji)}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="neo-pill-light">
                    {cert.date}
                  </span>
                  <ShareButton
                    title={cert.event}
                    text={`${cert.title} — ${cert.issuer} (${cert.date})`}
                    url={`/achievements/${getTopicSlug(cert.category)}?cert=${encodeURIComponent(cert.id)}`}
                  />
                </div>
              </div>

              <h3 className="neo-card-title">
                {cert.event}
              </h3>

              <div className="neo-issuer-row">
                <span className="neo-dot-indicator" />
                <span className="neo-issuer-name">{cert.issuer}</span>
              </div>

              <p style={{
                fontSize: '0.98rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                display: '-webkit-box',
                WebkitLineClamp: limit ? 2 : 'none',
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                marginBottom: '22px',
                position: 'relative',
                zIndex: 1,
                fontWeight: '500'
              }}>
                {cert.description}
              </p>

              <div style={{
                marginTop: 'auto',
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                position: 'relative',
                zIndex: 1
              }}>
                {(cert.tags || []).slice(0, 2).map((tag, tIdx) => (
                  <span key={tIdx} className="neo-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-tertiary)' }}>
              No certificates in this category.
            </div>
          )}
        </div>

        <div className="section-footer" style={{ textAlign: 'center', marginTop: '30px' }} data-aos="fade-up">
          {limit && filteredCerts.length > limit && (
            <InteractiveHoverButton as={Link} to="/certifications">
              See All Certifications
            </InteractiveHoverButton>
          )}
        </div>
      </div>

      {/* 3. Detail Modal */}
      {activeCertificate && (
        <div
          className="neo-modal-backdrop"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="cert-detailed-view neo-modal-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-topbar">
              <BackButton onClick={() => setActiveCertificate(null)} label="Back" />
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShareButton
                  variant="pill"
                  label="Share"
                  title={activeCertificate.event}
                  text={`${activeCertificate.title} — ${activeCertificate.issuer} (${activeCertificate.date})`}
                  url={`/achievements/${getTopicSlug(activeCertificate.category)}?cert=${encodeURIComponent(activeCertificate.id)}`}
                />
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }} className="cert-detailed-split">
              {/* Image side */}
              <div
                className="neo-modal-image-frame"
                style={{ flex: '1', minWidth: 'min(300px, 100%)', cursor: 'pointer', position: 'relative', zIndex: 2 }}
                onClick={() => setIsFullScreenImg(!isFullScreenImg)}
              >
                <img
                  src={activeCertificate.driveImageUrl}
                  alt={activeCertificate.event}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', transition: 'transform 0.4s' }}
                  onError={(e) => { e.target.src = '/vite.svg'; }}
                />
                {!isFullScreenImg && (
                  <div className="neo-expand-overlay">
                    <div className="neo-expand-badge">
                      <FaExpand size={20} />
                    </div>
                  </div>
                )}
              </div>

              {/* Details side */}
              <div style={{ flex: '1', minWidth: 'min(300px, 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 2 }}>
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span className="card-lead-icon">{getCertIcon(activeCertificate.emoji)}</span>
                    <h3 style={{ fontSize: '1.7rem', color: 'var(--text-primary)', fontWeight: '800', margin: 0 }}>{activeCertificate.title}</h3>
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: '700', margin: 0 }}>{activeCertificate.event}</h4>
                </div>

                <div className="neo-issuer-card">
                  <SiGoogle style={{ color: 'var(--text-primary)', fontSize: '1.6rem', opacity: activeCertificate.issuer.includes("Google") ? 1 : 0.25 }} />
                  <div>
                    <p style={{ margin: 0, fontWeight: '700', color: 'var(--text-primary)', fontSize: '1.05rem' }}>{activeCertificate.issuer}</p>
                    {activeCertificate.subIssuer && <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-tertiary)' }}>{activeCertificate.subIssuer}</p>}
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '25px', fontSize: '1.02rem' }}>
                  {activeCertificate.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', flexWrap: 'wrap', gap: '15px' }}>
                  <span className="neo-pill-dark" style={{ padding: '10px 18px', fontSize: '0.88rem', gap: '8px' }}>
                    <FaCalendarAlt /> Issued: {activeCertificate.date}
                  </span>

                  {activeCertificate.driveId && (
                    <InteractiveHoverButton
                      as="a"
                      href={`https://drive.google.com/file/d/${activeCertificate.driveId}/view`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt /> Open in New Tab
                    </InteractiveHoverButton>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '20px' }}>
                  {(activeCertificate.tags || []).map((tag, tIdx) => (
                    <span key={tIdx} className="neo-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Image Overlay */}
      {isFullScreenImg && activeCertificate && (
        <div
          className="neo-fullscreen-overlay"
          onClick={() => setIsFullScreenImg(false)}
        >
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => setIsFullScreenImg(false)}
            aria-label="Close fullscreen image"
            style={{ position: 'absolute', top: '20px', right: '20px' }}
          >
            <FaTimes />
          </button>
          <img
            src={activeCertificate.driveImageUrl}
            alt={activeCertificate.event}
            style={{ maxHeight: '90vh', maxWidth: '90vw', objectFit: 'contain', borderRadius: '12px' }}
          />
        </div>
      )}
    </section>
  )
}

export default Certifications
