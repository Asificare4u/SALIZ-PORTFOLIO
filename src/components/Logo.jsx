import logoMark from '../assets/logo-mark.webp'

export default function Logo() {
  return (
    <span className="logo">
      <img src={logoMark} alt="" width="36" height="36" />
      SALIZ <b>II</b>
    </span>
  )
}
