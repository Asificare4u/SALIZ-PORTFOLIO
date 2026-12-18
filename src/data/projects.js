import agritabangLogo from '../assets/agritabang-logo.webp'

// The big "currently working on" card at the top of the Projects section.
export const featuredProject = {
  name: 'AgriTabang',
  tagline: 'Farmers Profiling and Assistance Management System',
  description:
    'Our capstone system for Barangay Lindaban, Manolo Fortich, Bukidnon. It profiles farmers and manages the assistance they receive.',
  tags: ['Fertilizer Assistance', 'Cash Assistance', 'Seeds Assistance', 'Equipment Assistance'],
  logo: agritabangLogo,
  liveUrl: 'https://agritabang-tan.vercel.app/login',
  repoUrl: 'https://github.com/Asificare4u/AGRITABANG',
}

// Project tiles. `icon` must match a key in components/ProjectIcon.jsx.
export const projectGroups = [
  {
    label: 'Systems',
    projects: [
      { name: 'Artabang_F', href: 'https://github.com/salixes/Artabang_F', note: 'JavaScript', icon: 'layout' },
      { name: 'IT20.', href: 'https://github.com/salixes/IT20.', note: 'Java', icon: 'java' },
      { name: 'IT20C', href: 'https://github.com/salixes/IT20C', note: 'Java', icon: 'java' },
      { name: 'IT21C', href: 'https://github.com/salixes/IT21C', note: 'HTML', icon: 'code' },
      { name: 'IT23MITZI', href: 'https://github.com/salixes/IT23MITZI', note: 'HTML', icon: 'code' },
      { name: 'IT24C', href: 'https://github.com/salixes/IT24C', note: 'HTML', icon: 'code' },
      { name: 'IT24C5.', href: 'https://github.com/salixes/IT24C5.', note: 'CSS', icon: 'css' },
      { name: 'IT26B_PAG-OY', href: 'https://github.com/salixes/IT26B_PAG-OY', note: '', icon: 'folder' },
      { name: 'IT35-C-mobile', href: 'https://github.com/salixes/IT35-C-mobile', note: 'TypeScript', icon: 'phone' },
      { name: 'It35c-web-electron', href: 'https://github.com/salixes/It35c-web-electron', note: 'CSS', icon: 'desktop' },
      { name: 'IT37C_TODOLIST', href: 'https://github.com/salixes/IT37C_TODOLIST', note: 'HTML', icon: 'todo' },
      { name: 'minigames', href: 'https://github.com/salixes/minigames', note: '', icon: 'game' },
      { name: 'salizwebsite', href: 'https://github.com/salixes/salizwebsite', note: '', icon: 'globe' },
      { name: 'Aether Web App', href: 'https://github.com/Asificare4u/Aether-WEB-APPLICATION', note: 'HTML', icon: 'app' },
      { name: 'Aether\u2019s Company', href: 'https://github.com/Asificare4u/Aether-s-Company', note: '', icon: 'building' },
      { name: 'Aether Documentation', href: 'https://github.com/Asificare4u/Aether-Documentation', note: '', icon: 'book' },
    ],
  },
  {
    label: 'IoT',
    projects: [
      { name: 'IOT-dashboard', href: 'https://github.com/salixes/IOT-dashboard', note: 'HTML', icon: 'pulse' },
      { name: 'Smart-Car-Smog-Checker', href: 'https://github.com/salixes/Smart-Car-Smog-Checker', note: 'CSS', icon: 'car' },
    ],
  },
]
