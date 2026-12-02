import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { hasFlight, landFlight, cancelFlight } from '../lib/motion'

function FlightLayer() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!hasFlight()) return

    let tries = 0
    const timer = setInterval(() => {
      tries += 1
      const target = document.querySelector('[data-flight-target]')
      if (target && target.getBoundingClientRect().width > 0) {
        clearInterval(timer)
        landFlight(target)
      } else if (tries > 25) {
        clearInterval(timer)
        cancelFlight()
      }
    }, 40)

    return () => clearInterval(timer)
  }, [pathname])

  return null
}

export default FlightLayer