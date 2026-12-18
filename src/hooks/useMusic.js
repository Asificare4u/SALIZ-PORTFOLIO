import { useCallback, useRef, useState } from 'react'

// Controls a hidden YouTube player. The player is only mounted after the visitor
// clicks Play (browsers block autoplay with sound until the visitor interacts).
export default function useMusic() {
  const iframeRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)

  const send = (func) =>
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      '*',
    )

  const start = useCallback(() => {
    setStarted(true)
    setPlaying(true)
  }, [])

  const toggle = useCallback(() => {
    setPlaying((p) => {
      send(p ? 'pauseVideo' : 'playVideo')
      return !p
    })
  }, [])

  return { iframeRef, started, playing, start, toggle }
}
