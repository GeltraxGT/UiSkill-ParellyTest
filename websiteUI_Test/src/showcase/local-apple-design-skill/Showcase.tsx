import { useState } from 'react'
import './styles.css'

type Segment = 'general' | 'privacy' | 'display'

type Row =
  | { kind: 'toggle'; id: string; icon: string; label: string; detail: string }
  | { kind: 'chevron'; id: string; icon: string; label: string; detail: string }

interface Group {
  heading: string
  footer: string
  rows: Row[]
}

const SEGMENTS: Record<Segment, { label: string; groups: Group[] }> = {
  general: {
    label: 'General',
    groups: [
      {
        heading: 'Connectivity',
        footer: 'Wi-Fi and Bluetooth stay on for AirDrop, AirPlay, and location features.',
        rows: [
          { kind: 'toggle', id: 'wifi', icon: '◉', label: 'Wi-Fi', detail: 'Home-5G' },
          { kind: 'toggle', id: 'bluetooth', icon: 'ᛒ', label: 'Bluetooth', detail: 'On' },
          { kind: 'toggle', id: 'airplane', icon: '✈', label: 'Airplane Mode', detail: 'Off' },
        ],
      },
      {
        heading: 'About this iPhone',
        footer: 'Software updates install overnight when the phone is charging.',
        rows: [
          { kind: 'chevron', id: 'update', icon: '↓', label: 'Software Update', detail: 'iOS 26.1' },
          { kind: 'chevron', id: 'about', icon: 'ⓘ', label: 'About', detail: 'iPhone 17 Pro' },
        ],
      },
    ],
  },
  privacy: {
    label: 'Privacy',
    groups: [
      {
        heading: 'Location & Tracking',
        footer: 'Apps must ask before they track you across other apps and websites.',
        rows: [
          { kind: 'toggle', id: 'location', icon: '◎', label: 'Location Services', detail: 'On' },
          { kind: 'toggle', id: 'tracking', icon: '✕', label: 'Allow Apps to Request to Track', detail: 'Off' },
          { kind: 'toggle', id: 'analytics', icon: '◔', label: 'Share iPhone Analytics', detail: 'Off' },
        ],
      },
      {
        heading: 'Reports',
        footer: 'See which apps contacted which domains in the last seven days.',
        rows: [
          { kind: 'chevron', id: 'report', icon: '▤', label: 'App Privacy Report', detail: '7 days' },
        ],
      },
    ],
  },
  display: {
    label: 'Display',
    groups: [
      {
        heading: 'Appearance',
        footer: 'Dark Mode dims the interface and is easier on the eyes at night.',
        rows: [
          { kind: 'toggle', id: 'dark', icon: '◐', label: 'Dark Mode', detail: 'Off' },
          { kind: 'toggle', id: 'truetone', icon: '☀', label: 'True Tone', detail: 'On' },
          { kind: 'toggle', id: 'brightness', icon: '◑', label: 'Auto-Brightness', detail: 'On' },
          { kind: 'toggle', id: 'boldtext', icon: 'B', label: 'Bold Text', detail: 'Off' },
        ],
      },
      {
        heading: 'Text',
        footer: 'Larger text scales the whole interface. Layouts grow; nothing clips.',
        rows: [
          { kind: 'chevron', id: 'textsize', icon: 'A', label: 'Text Size', detail: 'Larger' },
        ],
      },
    ],
  },
}

const INITIAL_TOGGLES: Record<string, boolean> = {
  wifi: true,
  bluetooth: true,
  airplane: false,
  location: true,
  tracking: false,
  analytics: false,
  dark: false,
  truetone: true,
  brightness: true,
  boldtext: false,
}

const TYPE_SCALE = [
  { style: 'Large Title', spec: '34pt / 41pt / Regular', className: 'ap-t-large-title', sample: 'Settings' },
  { style: 'Title 2', spec: '22pt / 28pt / Regular', className: 'ap-t-title2', sample: 'Display & Brightness' },
  { style: 'Headline', spec: '17pt / 22pt / Semibold', className: 'ap-t-headline', sample: 'Wi-Fi' },
  { style: 'Body', spec: '17pt / 22pt / Regular', className: 'ap-t-body', sample: 'Body text is 17pt by default on iPhone.' },
  { style: 'Footnote', spec: '13pt / 18pt / Regular', className: 'ap-t-footnote', sample: 'Group footers explain the rows above them.' },
  { style: 'Caption 2', spec: '11pt / 13pt / Regular', className: 'ap-t-caption2', sample: 'Minimum size on iOS is 11pt.' },
]

export default function Showcase() {
  const [segment, setSegment] = useState<Segment>('general')
  const [toggles, setToggles] = useState<Record<string, boolean>>(INITIAL_TOGGLES)
  const current = SEGMENTS[segment]

  function flip(id: string) {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function onSegmentKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const keys = Object.keys(SEGMENTS) as Segment[]
    const next = keys[(keys.indexOf(segment) + (event.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length]
    setSegment(next)
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('.ap-segment')
    buttons[keys.indexOf(next)]?.focus()
  }

  return (
    <div className="ap">
      <div className="ap-hero-wrap ap-enter">
        <div className="ap-hero-backdrop" aria-hidden="true">
          <span className="ap-hero-band ap-hero-band-blue" />
          <span className="ap-hero-band ap-hero-band-green" />
          <span className="ap-hero-band ap-hero-band-orange" />
        </div>
        <div className="ap-glass">
          <p className="ap-t-caption2 ap-glass-eyebrow">Liquid Glass · Functional layer</p>
          <h3 className="ap-t-title2">Settings, the iOS way</h3>
          <p className="ap-t-body ap-glass-body">
            Grouped lists, a segmented control, and one glass surface floating
            over colorful content. The glass is the control layer, never the
            content layer.
          </p>
          <button type="button" className="ap-btn-primary">
            Open Settings
          </button>
        </div>
      </div>

      <div className="ap-block ap-enter" style={{ animationDelay: '80ms' }}>
        <h3 className="ap-t-title2">Segmented control</h3>
        <div className="ap-segmented" role="tablist" aria-label="Settings section" onKeyDown={onSegmentKeyDown}>
          {(Object.keys(SEGMENTS) as Segment[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              className="ap-segment"
              aria-selected={segment === key}
              tabIndex={segment === key ? 0 : -1}
              onClick={() => setSegment(key)}
            >
              {SEGMENTS[key].label}
            </button>
          ))}
        </div>
        <p className="ap-t-footnote">
          One size for every segment. Style, not size, marks the selected one.
        </p>
      </div>

      <div className="ap-block ap-enter" style={{ animationDelay: '160ms' }} key={segment}>
        <h3 className="ap-t-title2">{current.label}</h3>
        {current.groups.map((group) => (
          <div key={group.heading} className="ap-group">
            <p className="ap-t-footnote ap-group-heading">{group.heading.toUpperCase()}</p>
            <ul className="ap-list">
              {group.rows.map((row) => (
                <li key={row.id} className="ap-row">
                  <span className="ap-row-icon" aria-hidden="true">{row.icon}</span>
                  <span className="ap-t-body ap-row-label">{row.label}</span>
                  {row.kind === 'toggle' ? (
                    <>
                      <span className="ap-t-body ap-row-detail">{toggles[row.id] ? 'On' : 'Off'}</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={toggles[row.id]}
                        aria-label={row.label}
                        className="ap-switch"
                        onClick={() => flip(row.id)}
                      >
                        <span className="ap-switch-knob" />
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="ap-t-body ap-row-detail">{row.detail}</span>
                      <span className="ap-chevron" aria-hidden="true">›</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <p className="ap-t-footnote ap-group-footer">{group.footer}</p>
          </div>
        ))}
      </div>

      <div className="ap-block ap-enter" style={{ animationDelay: '240ms' }}>
        <h3 className="ap-t-title2">System typography</h3>
        <p className="ap-t-body">
          San Francisco text styles at the Large (default) Dynamic Type size.
          Body is 17pt, the iOS default. Nothing goes below 11pt.
        </p>
        <ul className="ap-type-list">
          {TYPE_SCALE.map((row) => (
            <li key={row.style} className="ap-type-row">
              <span className={row.className}>{row.sample}</span>
              <span className="ap-t-footnote ap-type-spec">
                {row.style} — {row.spec}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
