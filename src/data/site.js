import portraitCutout from '../assets/portrait-cutout.webp'
import portrait from '../assets/portrait.jpg'

// YouTube video id for the intro music (the part after youtu.be/ in the link).
export const musicVideoId = import.meta.env.VITE_MUSIC_VIDEO_ID || 'nNJkh92SwUk'

export const email = import.meta.env.VITE_CONTACT_EMAIL || 'salixespersonaluse@gmail.com'

export const site = {
  firstName: 'Saliz II',
  lastName: 'Pag-oy',
  fullName: 'Saliz II Romero Pag-oy',
  roles: ['Web Developer', 'Programmer'],
  lead:
    'Web developer and BSIT student at Northern Bukidnon State College. I\u2019m the programmer on our 4th-year capstone, AgriTabang, and I focus on web-based systems and multimedia.',
  footerBlurb: 'Web developer and BSIT student at Northern Bukidnon State College.',
  email,
  phone: '0993 248 6310',
  phoneHref: 'tel:09932486310',
  facebook: 'https://www.facebook.com/salixez',
  github: 'https://github.com/salixes',
  github2: 'https://github.com/Asificare4u',
  linkedin: 'https://www.linkedin.com/in/saliz-pag-oy',
  address: 'Derbysea Home, Damilag, Manolo Fortich, Bukidnon',
  portraitCutout,
  portrait,
}

export const aboutDetails = [
  ['Name', 'Saliz II Romero Pag-oy'],
  ['Email', email],
  ['Phone', '0993 248 6310'],
  ['Location', 'Damilag, Manolo Fortich, Bukidnon'],
  ['School', 'Northern Bukidnon State College'],
]

export const education = [
  { title: 'BS Information Technology, 4th year', school: 'Northern Bukidnon State College' },
  { title: 'Secondary education', school: 'Alae National High School' },
  { title: 'Elementary education', school: 'Bantuanon Elementary School' },
]

export const heroChips = [
  { label: 'HTML', color: '#e44d26' },
  { label: 'React', color: '#61dafb' },
  { label: 'TypeScript', color: '#3178c6' },
  { label: 'Supabase', color: '#3ecf8e' },
]

export const designs = [
  { id: 'orange', label: 'Orange Glow', color: '#ff8a00' },
  { id: 'cyan', label: 'Cyan Tech', color: '#22d3ee' },
  { id: 'nova', label: 'Nova Glass', color: '#5b8cff' },
  { id: 'velvet', label: 'Velvet', color: '#b5485a' },
  { id: 'mocha', label: 'Mocha', color: '#d8bfb6' },
]
