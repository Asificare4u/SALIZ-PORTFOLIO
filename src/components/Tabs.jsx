// Pill-style tab buttons. `tabs` is a list of labels; `active` is the selected index.
export default function Tabs({ tabs, active, onChange, label }) {
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={i === active}
          className={'tab' + (i === active ? ' on' : '')}
          onClick={() => onChange(i)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
