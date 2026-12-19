import { useCallback, useEffect, useRef, useState } from 'react'

// Plays a short pre-recorded greeting (src/assets/welcome-robot.mp3).
// Browsers block sound until the visitor taps or clicks the page, so `play()` is safe to
// call at any time: if it is blocked nothing happens, and it can be tried again later.
export default function useGreetingAudio(src) {
  const audio = useRef(null)
  const played = useRef(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    if (audio.current) return
    const a = new Audio(src)
    a.preload = 'auto'
    a.volume = 1 // full volume
    a.addEventListener('playing', () => {
      played.current = true
      setSpeaking(true)
    })
    a.addEventListener('ended', () => setSpeaking(false))
    a.addEventListener('pause', () => setSpeaking(false))
    audio.current = a
  }, [src])

  const play = useCallback(() => {
    const a = audio.current
    if (!a || played.current) return
    a.play().catch(() => {}) // blocked before the first tap: try again after a click
  }, [])

  const hasPlayed = useCallback(() => played.current, [])

  return { play, hasPlayed, speaking }
}
