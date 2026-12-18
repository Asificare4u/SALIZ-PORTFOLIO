import Logo from './Logo.jsx'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

export default function Nav() {
  return (
    <nav>
      <Logo />
      {links.map(([label, href]) => (
        <a key={href} className="l" href={href}>
          {label}
        </a>
      ))}
      <a className="navbtn" href="#contact">
        Let’s talk
      </a>
    </nav>
  )
}
