import { useEffect, useRef, useState } from 'react'

function AnimatedMoney({ value }) {
  const [shown, setShown] = useState(0)
  const from = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = value
      setShown(value)
      return
    }

    const start = performance.now()
    const startValue = from.current
    let frame

    function step(now) {
      const t = Math.min((now - start) / 600, 1)
      const eased = 1 - Math.pow(1 - t, 4)
      const current = startValue + (value - startValue) * eased
      from.current = current
      setShown(current)
      if (t < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{shown.toFixed(2)}</span>
}

export default AnimatedMoney