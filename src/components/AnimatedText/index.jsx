import { Fragment } from 'react'
import './index.css'

// Animate the inner glyph so the pointer stays over a stationary target.
export function bounce(event) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  event.currentTarget.firstElementChild.animate(
    [
      { transform: 'none' },
      { transform: 'scale(1.12, .83)', offset: 0.14 },
      { transform: 'translateY(-.26em) scale(.94, 1.1)', offset: 0.38 },
      { transform: 'scale(1.08, .9)', offset: 0.6 },
      { transform: 'translateY(-.08em)', offset: 0.78 },
      { transform: 'none' },
    ],
    { duration: 570, easing: 'ease-in-out' }
  )
}

export function BouncyHeading({ children, id }) {
  let step = 0
  return (
    <h1 id={id} aria-label={children}>
      {children.split(' ').map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span className="word" aria-hidden="true">
            {Array.from(word, (letter, i) => (
              <span className="letter" key={i} style={{ '--step': step++ }} onPointerEnter={bounce}>
                <span>{letter}</span>
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h1>
  )
}

export function StreamingText({ children, byLetter = false }) {
  const parts = byLetter ? Array.from(children) : children.split(' ')

  return (
    <span className="stream">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {parts.map((part, index) => (
          <Fragment key={index}>
            {!byLetter && index > 0 && ' '}
            {part === ' ' ? (
              ' '
            ) : (
              <span className="stream-part" style={{ '--step': index }}>
                {part}
              </span>
            )}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
