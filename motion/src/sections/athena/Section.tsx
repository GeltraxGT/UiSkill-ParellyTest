import './styles.css'

const LETTERS = ['A', 'T', 'H', 'E', 'N', 'A'] as const

export default function Section() {
  return (
    <section className="ath" aria-label="Athena — reveal">
      <div className="ath-media">
        <img
          className="ath-img"
          src="/images/athena-bw.jpg"
          alt="Black-and-white bust of Athena"
        />
        <div className="ath-scrim" aria-hidden="true" />
      </div>
      <div className="ath-content">
        <h1 className="ath-title" aria-label="ATHENA">
          {LETTERS.map((letter, i) => (
            <span
              key={i}
              className="ath-letter"
              aria-hidden="true"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {letter}
            </span>
          ))}
        </h1>
        <p className="ath-lede">
          Carved in marble, revealed in light. Six letters, one goddess.
        </p>
        <p className="ath-credit">Motion C · staging + slow in and slow out</p>
      </div>
    </section>
  )
}
