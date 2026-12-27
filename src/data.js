import project9Image from './assets/images/9.jpg'
import project10Image from './assets/images/10.jpg'
import project11Image from './assets/images/11.jpg'
import tour3Image from './assets/images/3.jpg'
import tour4Image from './assets/images/4.jpg'
import tour5Image from './assets/images/5.jpg'
import tour6Image from './assets/images/6.jpg'
import tour7Image from './assets/images/7.jpg'
import tour8Image from './assets/images/8.jpg'
import cebuTourCertificateImage from './assets/certificates/cebu-educational-tour.jpg'

export const profile = { name: 'Alexander John A. Hinayon', initials: 'Der', location: 'Davao City, PH', focus: 'Web Development', status: 'Open to internships' }

export const skills = [
  { group: 'Languages', items: [['JavaScript', 80], ['HTML / CSS', 90], ['Python', 65], ['Java', 55]] },
  { group: 'Frameworks & Tools', items: [['React', 75], ['Git / GitHub', 70], ['Vite', 70], ['Figma', 60]] },
]
export const education = [
  { school: 'Holy Cross of Davao College', degree: 'BS in Information Technology', years: '2024 – present' },
  { school: 'Philippine Academy of Sakta Davao Inc.', degree: 'STEM Strand', years: '2022 – 2024' },
]
export const interests = ['Web development', 'UI design', 'Open source', 'Networking', 'Gaming']
export const goals = 'Grow into a full-stack developer who builds fast, accessible products and keeps learning in public.'

export const projects = [
  { id: 9, title: "D'Bay Samal Beach & Resort", cat: 'Web', tech: ['HTML', 'CSS', 'JavaScript'], desc: 'A resort website showcasing its beachfront setting, rooms, amenities, and contact options.', detail: "A welcoming landing page for D'Bay Samal Beach & Resort, designed to introduce the property and help visitors explore the resort.", repo: '', img: project9Image },
  { id: 10, title: 'Attendance Tracker', cat: 'Mobile', tech: ['Mobile UI', 'Student Management'], desc: 'A mobile attendance app for organizing classes, managing students, and keeping attendance records.', detail: 'A simple attendance-tracking concept focused on making classroom and student records quick to access.', repo: '', img: project10Image },
  { id: 11, title: 'Kool Pals', cat: 'Mobile', tech: ['Mobile UI', 'Authentication'], desc: 'A mobile sign-in screen for Kool Pals with email login and social sign-in options.', detail: 'A colorful mobile login interface with account sign-up and familiar social sign-in choices.', repo: '', img: project11Image },
]

export const tours = [
  { id: 3, company: 'MAIOSOFT', location: 'Cebu City', gallery: [tour3Image] },
  { id: 4, company: 'CUBEWORKS', location: 'Cebu City', gallery: [tour4Image] },
  { id: 5, company: 'RIVAN UT CEBU', location: 'Cebu City', gallery: [tour5Image] },
  { id: 6, company: 'MATA TECHNOLOGIES', location: 'Cebu City', gallery: [tour6Image] },
  { id: 7, company: 'SANSAN', location: 'Cebu City', gallery: [tour7Image] },
  { id: 8, company: 'PAGASA Cebu Weather Radar Station', location: 'Cebu City', gallery: [tour8Image] },
]

export const certificates = [
  { id: 5, title: 'Certificate of Completion', org: 'Cebu Educational Tour', date: '2026-11-27', desc: 'Certificate of completion for participating in an educational tour of Cebu-based companies.', img: cebuTourCertificateImage },
]
