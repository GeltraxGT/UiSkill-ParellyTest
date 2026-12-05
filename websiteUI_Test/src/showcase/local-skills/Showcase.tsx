import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './styles.css'

type Density = 'comfortable' | 'dense'

interface TypeRow {
  role: string
  className: string
  spec: string
  sample: string
}

const TYPE_ROWS: TypeRow[] = [
  { role: 'Display', className: 'ls-t-display', spec: '40px / 1.1 / 700', sample: 'Interfaces that read themselves' },
  { role: 'Heading', className: 'ls-t-heading', spec: '28px / 1.25 / 700', sample: 'Type scale, spacing, color' },
  { role: 'Subheading', className: 'ls-t-sub', spec: '20px / 1.3 / 600', sample: 'One scale, one decision per role' },
  { role: 'Body', className: 'ls-t-body', spec: '16px / 1.6 / 400', sample: 'Body copy sets the floor at 16px and keeps a 60 to 75 character measure.' },
  { role: 'Caption', className: 'ls-t-caption', spec: '13px / 1.5 / 400', sample: 'Captions start at 13px and rarely go below 12px.' },
  { role: 'Label', className: 'ls-t-label', spec: '12px / 1.5 / 600 / +0.05em', sample: 'UPPERCASE LABELS' },
]

interface Swatch {
  token: string
  role: string
  value: string
  dark: boolean
}

const SWATCHES: Swatch[] = [
  { token: '--ls-text', role: 'Body text', value: '#171717', dark: false },
  { token: '--ls-text-secondary', role: 'Secondary text', value: '#525252', dark: false },
  { token: '--ls-accent-solid', role: 'Primary action fill', value: '#1d4ed8', dark: true },
  { token: '--ls-accent-text', role: 'Accent text and links', value: '#1d4ed8', dark: false },
  { token: '--ls-success', role: 'Success text', value: '#166534', dark: false },
  { token: '--ls-danger', role: 'Error text', value: '#b91c1c', dark: false },
  { token: '--ls-border-strong', role: 'Input boundary, 3:1', value: '#737373', dark: false },
  { token: '--ls-surface', role: 'Surface', value: '#ffffff', dark: false },
]

const COMFORTABLE_COPY =
  'Good interfaces are measured, not preferred. A type scale pairs each size with its line-height and weight, so a role is one decision instead of three. The measure stays capped at sixty to seventy-five characters, and every paragraph keeps room to breathe.'

const DENSE_COPY =
  'Dense tools earn smaller text by keeping the same scale. Gaps shrink, the measure stays capped, and nothing clips when a string grows.'

export default function Showcase() {
  const [density, setDensity] = useState<Density>('comfortable')
  const [tickets, setTickets] = useState(12)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [saved, setSaved] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: { name?: string; email?: string } = {}
    if (name.trim().length < 2) {
      next.name = 'Enter your name, at least 2 characters.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter an email address like name@example.com.'
    }
    setErrors(next)
    setSaved(false)
    if (next.name) {
      nameRef.current?.focus()
      return
    }
    if (next.email) {
      emailRef.current?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <div className="ls">
      <div className="ls-block ls-enter" style={{ animationDelay: '0ms' }}>
        <h3>Type scale</h3>
        <p className="ls-t-body ls-measure">
          Each size is one role, with its line-height and weight fixed.
          Headings descend with level, body text stays at 16px, and small
          text never drops below weight 400.
        </p>
        <ul className="ls-type-list">
          {TYPE_ROWS.map((row) => (
            <li key={row.role} className="ls-type-row">
              <span className={row.className}>{row.sample}</span>
              <span className="ls-spec">
                {row.role} — {row.spec}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ls-block ls-enter" style={{ animationDelay: '100ms' }}>
        <h3>Spacing and layout</h3>
        <p className="ls-t-body ls-measure">
          Groups are spaced, not lined. The gap between groups is twice the
          gap inside one, so 8px inside a group means 16px or more between
          groups.
        </p>
        <div className="ls-space-demo" aria-label="Spacing scale: 8, 16 and 32 pixels">
          <span className="ls-space-bar ls-space-8">8px inside a group</span>
          <span className="ls-space-bar ls-space-16">16px between groups</span>
          <span className="ls-space-bar ls-space-32">32px between sections</span>
        </div>
        <div className="ls-density" role="group" aria-label="Body copy density">
          <button
            type="button"
            className="ls-toggle"
            aria-pressed={density === 'comfortable'}
            onClick={() => setDensity('comfortable')}
          >
            Comfortable
          </button>
          <button
            type="button"
            className="ls-toggle"
            aria-pressed={density === 'dense'}
            onClick={() => setDensity('dense')}
          >
            Dense
          </button>
        </div>
        <p className={density === 'dense' ? 'ls-t-body ls-dense ls-measure' : 'ls-t-body ls-measure'}>
          {density === 'dense' ? DENSE_COPY : COMFORTABLE_COPY}
        </p>
        <p className="ls-t-body">
          Open tickets:{' '}
          <span className="ls-count">{tickets}</span>{' '}
          <button type="button" className="ls-text-button" onClick={() => setTickets((n) => n + 1)}>
            Add one
          </button>
        </p>
      </div>

      <div className="ls-block ls-enter" style={{ animationDelay: '200ms' }}>
        <h3>Color tokens</h3>
        <p className="ls-t-body ls-measure">
          Components use semantic tokens only, never a raw value. Each token
          names a job, and every text pair here measures at least 4.5:1
          against the surface it renders on.
        </p>
        <ul className="ls-swatch-list">
          {SWATCHES.map((swatch) => (
            <li key={swatch.token} className="ls-swatch">
              <span
                className="ls-swatch-chip"
                style={{ backgroundColor: `var(${swatch.token})` }}
                aria-hidden="true"
              />
              <span className="ls-swatch-name">{swatch.token}</span>
              <span className="ls-swatch-role">
                {swatch.role} — {swatch.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ls-block ls-enter" style={{ animationDelay: '300ms' }}>
        <h3>Accessible form</h3>
        <p className="ls-t-body ls-measure">
          Every field has a visible label, errors are announced beside the
          field that failed, and the first invalid field takes focus on
          submit.
        </p>
        <form className="ls-form" onSubmit={submit} noValidate>
          <div className="ls-field">
            <label htmlFor="ls-name">Name</label>
            <p id="ls-name-hint" className="ls-hint">
              Use at least 2 characters.
            </p>
            <input
              id="ls-name"
              ref={nameRef}
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'ls-name-hint ls-name-error' : 'ls-name-hint'}
            />
            {errors.name ? (
              <p id="ls-name-error" className="ls-error" role="alert">
                <span aria-hidden="true">! </span>
                {errors.name}
              </p>
            ) : null}
          </div>
          <div className="ls-field">
            <label htmlFor="ls-email">Email</label>
            <p id="ls-email-hint" className="ls-hint">
              We send the receipt here.
            </p>
            <input
              id="ls-email"
              ref={emailRef}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'ls-email-hint ls-email-error' : 'ls-email-hint'}
            />
            {errors.email ? (
              <p id="ls-email-error" className="ls-error" role="alert">
                <span aria-hidden="true">! </span>
                {errors.email}
              </p>
            ) : null}
          </div>
          <button type="submit" className="ls-btn-primary">
            Save profile
          </button>
        </form>
        <p role="status" className="ls-status">
          {saved ? (
            <>
              Profile saved.{' '}
              <button type="button" className="ls-text-button" onClick={() => setSaved(false)}>
                Undo
              </button>
            </>
          ) : (
            ''
          )}
        </p>
      </div>
    </div>
  )
}
