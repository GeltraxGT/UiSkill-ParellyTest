import { useEffect, useState } from 'react'
import './styles.css'

const CARDS = [
  { title: 'Exact properties', text: 'Every transition names transform and opacity. Never transition: all.' },
  { title: 'Ease-out, never ease-in', text: 'Entering UI starts fast, so it feels responsive the instant it appears.' },
  { title: 'Origin-aware toast', text: 'The toast scales from its trigger button, not from the centre of the page.' },
]

export default function Showcase() {
  const [mounted, setMounted] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  function showToast(message: string) {
    setToast(message)
  }

  return (
    <div className="emil-wrap">
      <div className="emil-demo">
        <button
          type="button"
          className="emil-feature"
          onClick={() => showToast('Pressed. The card scaled to 0.97 in 160ms, so the press felt instant.')}
        >
          <span className="emil-feature-title">Press this card</span>
          <p>
            A pressable card with a 0.97 active scale. The feedback is the
            animation: transform only, 160ms, ease-out.
          </p>
        </button>

        <div className="emil-row">
          {CARDS.map((card, index) => (
            <button
              key={card.title}
              type="button"
              className="emil-card"
              data-mounted={mounted}
              style={{ transitionDelay: `${index * 50}ms` }}
              onClick={() => showToast(`${card.title}: ${card.text}`)}
            >
              <span className="emil-card-title">{card.title}</span>
              <p>{card.text}</p>
            </button>
          ))}
        </div>

        <div className="emil-actions">
          <span className="emil-trigger">
            <button
              type="button"
              className="emil-button"
              onClick={() => showToast('Toast saved. It entered from this button in 200ms, ease-out.')}
            >
              Show toast
            </button>
            <span role="status" />
            {toast !== null && (
              <span className="emil-toast" data-visible>
                {toast}
                <button type="button" onClick={() => setToast(null)}>
                  Dismiss
                </button>
              </span>
            )}
          </span>
        </div>
      </div>

      <p className="emil-note">
        One fix, applied to every transition on this page, in the review
        format from the skill.
      </p>

      <table className="emil-table">
        <thead>
          <tr>
            <th>Before</th>
            <th>After</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>transition: all 300ms</code></td>
            <td><code>transition: transform 200ms ease-out, opacity 200ms ease-out</code></td>
            <td>Specify exact properties; avoid <code>all</code></td>
          </tr>
          <tr>
            <td><code>transform: scale(0)</code></td>
            <td><code>transform: scale(0.95); opacity: 0</code></td>
            <td>Nothing in the real world appears from nothing</td>
          </tr>
          <tr>
            <td>No <code>:active</code> state on button</td>
            <td><code>transform: scale(0.97)</code> on <code>:active</code></td>
            <td>Buttons must feel responsive to press</td>
          </tr>
          <tr>
            <td><code>transform-origin: center</code> on toast</td>
            <td><code>transform-origin: bottom left</code>, anchored to its trigger</td>
            <td>Popovers and toasts should scale from their trigger</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
