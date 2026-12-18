import { musicVideoId } from '../data/site.js'

// Hidden YouTube embed (audio only to the visitor) plus a small pause/play button.
export default function MusicPlayer({ iframeRef, started, playing, onToggle }) {
  if (!started) return null

  const src =
    `https://www.youtube.com/embed/${musicVideoId}` +
    `?autoplay=1&loop=1&playlist=${musicVideoId}&controls=0&enablejsapi=1&playsinline=1`

  return (
    <>
      <iframe
        ref={iframeRef}
        className="yt"
        src={src}
        title="Background music"
        allow="autoplay; encrypted-media"
        tabIndex={-1}
      />
      <button
        type="button"
        className="mbtn"
        onClick={onToggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        aria-pressed={playing}
      >
        <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
        <span>{playing ? 'Music on' : 'Music off'}</span>
      </button>
    </>
  )
}
