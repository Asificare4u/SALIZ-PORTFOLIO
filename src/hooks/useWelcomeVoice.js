import { useCallback, useRef } from 'react'

// Speaks a short greeting with the browser's built-in voice (no audio file needed).
// Browsers only allow speech after the visitor has tapped or clicked the page, so
// `speak()` is safe to call any time: if it is blocked, nothing happens and
// `hasSpoken()` stays false so it can be tried again after a click.
export default function useWelcomeVoice(text) {
  const spoken = useRef(false)

  const speak = useCallback(() => {
    if (spoken.current || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const synth = window.speechSynthesis
    const utter = new SpeechSynthesisUtterance(text)

    const english = synth.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('en'))
    const voice =
      english.find((v) => /google us english|samantha|natural|aria|jenny/i.test(v.name)) ||
      english.find((v) => v.lang === 'en-US') ||
      english[0]
    if (voice) {
      utter.voice = voice
      utter.lang = voice.lang
    } else {
      utter.lang = 'en-US'
    }
    utter.rate = 0.95
    utter.onstart = () => {
      spoken.current = true
    }
    utter.onerror = () => {} // blocked before the first click: ignore, try again later

    synth.cancel()
    synth.speak(utter)
  }, [text])

  const hasSpoken = useCallback(() => spoken.current, [])

  return { speak, hasSpoken }
}
