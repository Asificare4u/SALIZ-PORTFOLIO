// Skill / tool logos as small inline SVG components.
// Each one accepts normal SVG props (width, height, className...).

export const Html = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M6 4l3.5 38L24 46l14.5-4L42 4z" fill="#e44d26"/><path d="M24 7v36l12-3.3L39 7z" fill="#f16529"/><text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="22" fill="#fff">5</text></svg>
)

export const Css = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M6 4l3.5 38L24 46l14.5-4L42 4z" fill="#1572b6"/><path d="M24 7v36l12-3.3L39 7z" fill="#33a9dc"/><text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="22" fill="#fff">3</text></svg>
)

export const JavaScript = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><rect x="4" y="4" width="40" height="40" fill="#f0db4f"/><text x="32" y="40" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="19" fill="#323330">JS</text></svg>
)

export const TypeScript = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="3" fill="#3178c6"/><text x="24" y="36" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="20" fill="#fff">TS</text></svg>
)

export const ReactLogo = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><g fill="none" stroke="#61dafb" strokeWidth="2.5"><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/></g><circle cx="24" cy="24" r="3.5" fill="#61dafb"/></svg>
)

export const Php = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><ellipse cx="24" cy="24" rx="22" ry="13" fill="#777bb3"/><text x="24" y="29" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="15" fill="#000">php</text></svg>
)

export const Java = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M18 8c4 4-4 6 1 11M25 5c5 5-5 8 1 14" fill="none" stroke="#e76f00" strokeWidth="2.5" strokeLinecap="round"/><path d="M10 25h26v3c0 8-5 13-13 13s-13-5-13-13zM36 27h3a4 4 0 010 8h-4" fill="none" stroke="#5382a1" strokeWidth="3"/><path d="M8 44h30" stroke="#5382a1" strokeWidth="3"/></svg>
)

export const Supabase = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M26 4v18h14L22 44V26H8z" fill="#3ecf8e"/></svg>
)

export const Esp32 = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><rect x="12" y="12" width="24" height="24" rx="3" fill="#e7352c"/><g stroke="#ccc" strokeWidth="3"><path d="M18 6v6M18 36v6M6 18h6M36 18h6"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6"/><path d="M30 6v6M30 36v6M6 30h6M36 30h6"/></g><text x="24" y="28" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="9" fill="#fff">ESP</text></svg>
)

export const Cpp = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M24 3l18 10v22L24 45 6 35V13z" fill="#00599c"/><text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="15" fill="#fff">C++</text></svg>
)

export const PacketTracer = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><g stroke="#049fd9" strokeWidth="4" strokeLinecap="round"><path d="M8 28v8M16 20v16M24 12v24M32 20v16M40 28v8"/></g></svg>
)

export const VsCode = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M34 4L14 22 7 17 4 19v10l3 2 7-5 20 18 10-5V9z" fill="#007acc"/><path d="M34 14L22 24l12 10z" fill="#1f9cf0"/></svg>
)

export const GitHub = (props) => (
  <svg {...props} data-i="true" viewBox="0 0 24 24" width="52" height="52" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .3"/></svg>
)

export const Figma = (props) => (
  <svg {...props} viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><rect x="14" y="3" width="10" height="14" rx="5" fill="#f24e1e"/><rect x="24" y="3" width="10" height="14" rx="5" fill="#ff7262"/><rect x="14" y="17" width="10" height="14" rx="5" fill="#a259ff"/><circle cx="29" cy="24" r="5" fill="#1abcfe"/><path d="M14 36a5 5 0 015-5h5v5a5 5 0 01-10 0z" fill="#0acf83"/></svg>
)

export const Vercel = (props) => (
  <svg {...props} data-i="true" viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M24 8l18 32H6z" fill="currentColor"/></svg>
)
