// Shared animation helpers: product image flight + fly-to-bag

let flight = null

function reduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function hasFlight() {
  return flight !== null
}

export function startImageFlight(img) {
  if (!img || reduced()) return
  cancelFlight(true)

  const rect = img.getBoundingClientRect()
  const clone = img.cloneNode(false)
  clone.className = ''
  Object.assign(clone.style, {
    position: 'fixed',
    left: rect.left + 'px',
    top: rect.top + 'px',
    width: rect.width + 'px',
    height: rect.height + 'px',
    maxWidth: 'none',
    maxHeight: 'none',
    margin: '0',
    objectFit: 'contain',
    zIndex: '9999',
    pointerEvents: 'none',
    filter: 'drop-shadow(0 10px 14px rgba(26, 31, 22, 0.12))',
  })
  document.body.appendChild(clone)
  img.style.visibility = 'hidden'

  flight = {
    img,
    clone,
    rect,
    timer: setTimeout(() => cancelFlight(), 2500),
  }
}

export function cancelFlight(immediate = false) {
  if (!flight) return
  const { img, clone, timer } = flight
  clearTimeout(timer)
  flight = null
  img.style.visibility = ''
  if (immediate) {
    clone.remove()
    return
  }
  const fade = clone.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 250,
    fill: 'forwards',
  })
  fade.onfinish = () => clone.remove()
}

export function landFlight(target) {
  if (!flight) return
  const { clone, rect, timer } = flight
  clearTimeout(timer)
  flight = null

  const to = target.getBoundingClientRect()
  const scale = Math.min(to.width / rect.width, to.height / rect.height)
  const dx = to.left + to.width / 2 - (rect.left + rect.width / 2)
  const dy = to.top + to.height / 2 - (rect.top + rect.height / 2)

  target.style.opacity = '0'
  const move = clone.animate(
    [
      { transform: 'translate(0px, 0px) scale(1)' },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
    ],
    { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
  )
  move.onfinish = () => {
    target.style.opacity = ''
    clone.remove()
  }
}

export function flyToBag(img) {
  const bag = document.querySelector('[data-bag-target]')
  if (!img || !bag || reduced()) return

  const from = img.getBoundingClientRect()
  const to = bag.getBoundingClientRect()
  const size = 56

  const ghost = img.cloneNode(false)
  ghost.className = ''
  Object.assign(ghost.style, {
    position: 'fixed',
    left: from.left + from.width / 2 - size / 2 + 'px',
    top: from.top + from.height / 2 - size / 2 + 'px',
    width: size + 'px',
    height: size + 'px',
    maxWidth: 'none',
    maxHeight: 'none',
    margin: '0',
    objectFit: 'contain',
    zIndex: '9999',
    pointerEvents: 'none',
    filter: 'drop-shadow(0 8px 12px rgba(26, 31, 22, 0.25))',
  })
  document.body.appendChild(ghost)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)

  const arc = ghost.animate(
    [
      { transform: 'translate(0px, 0px) scale(1)', opacity: 1, offset: 0 },
      {
        transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 90}px) scale(0.8)`,
        opacity: 1,
        offset: 0.55,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0.2, offset: 1 },
    ],
    { duration: 750, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' }
  )
  arc.onfinish = () => {
    ghost.remove()
    bag.classList.remove('bump')
    void bag.offsetWidth
    bag.classList.add('bump')
  }
}