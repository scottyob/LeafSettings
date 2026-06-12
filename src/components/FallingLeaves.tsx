const LEAF_DATA = [
  { emoji: '🍃', left: '3%',  delay: '0s',    duration: '7s',  size: '2rem'   },
  { emoji: '🍂', left: '9%',  delay: '2.1s',  duration: '9s',  size: '1.5rem' },
  { emoji: '🌿', left: '15%', delay: '0.5s',  duration: '6s',  size: '2.5rem' },
  { emoji: '🍁', left: '22%', delay: '3.8s',  duration: '8s',  size: '1.8rem' },
  { emoji: '🍃', left: '28%', delay: '1.2s',  duration: '10s', size: '1.2rem' },
  { emoji: '🍂', left: '35%', delay: '4.5s',  duration: '7s',  size: '2.2rem' },
  { emoji: '🌱', left: '41%', delay: '0.9s',  duration: '8s',  size: '1.6rem' },
  { emoji: '🍃', left: '48%', delay: '6.1s',  duration: '6.5s',size: '2rem'   },
  { emoji: '🍁', left: '54%', delay: '2.7s',  duration: '9s',  size: '1.4rem' },
  { emoji: '🌿', left: '60%', delay: '1.8s',  duration: '7.5s',size: '2.4rem' },
  { emoji: '🍃', left: '67%', delay: '5.3s',  duration: '8s',  size: '1.7rem' },
  { emoji: '🍂', left: '73%', delay: '0.3s',  duration: '6s',  size: '2rem'   },
  { emoji: '🌱', left: '79%', delay: '3.2s',  duration: '9.5s',size: '1.3rem' },
  { emoji: '🍃', left: '85%', delay: '7.0s',  duration: '7s',  size: '2.2rem' },
  { emoji: '🍁', left: '91%', delay: '1.5s',  duration: '8.5s',size: '1.9rem' },
  { emoji: '🍂', left: '97%', delay: '4.0s',  duration: '6s',  size: '1.5rem' },
  { emoji: '🌿', left: '6%',  delay: '8.2s',  duration: '7s',  size: '1.8rem' },
  { emoji: '🍃', left: '19%', delay: '5.7s',  duration: '10s', size: '2.3rem' },
  { emoji: '🍁', left: '44%', delay: '9.1s',  duration: '8s',  size: '1.4rem' },
  { emoji: '🌱', left: '63%', delay: '6.6s',  duration: '7.5s',size: '2rem'   },
  { emoji: '🍃', left: '82%', delay: '2.4s',  duration: '9s',  size: '1.6rem' },
  { emoji: '🍂', left: '57%', delay: '11s',   duration: '8s',  size: '1.9rem' },
  { emoji: '🌿', left: '32%', delay: '10s',   duration: '6.5s',size: '2.1rem' },
  { emoji: '🍁', left: '76%', delay: '12s',   duration: '7s',  size: '1.7rem' },
  { emoji: '🍃', left: '50%', delay: '13s',   duration: '9s',  size: '2.5rem' },
]

export function FallingLeaves() {
  return (
    <div className="leaf-field" aria-hidden="true">
      {LEAF_DATA.map((leaf, i) => (
        <span
          key={i}
          className="falling-leaf"
          style={{
            left: leaf.left,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
            fontSize: leaf.size,
          }}
        >
          {leaf.emoji}
        </span>
      ))}
    </div>
  )
}
