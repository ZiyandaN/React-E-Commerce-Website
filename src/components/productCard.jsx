import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addItem } from '../features/cart/cartSlice'
import { startImageFlight, flyToBag } from '../lib/motion'

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const timer = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function handleAdd() {
    flyToBag(imgRef.current)
    dispatch(addItem(product))
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1400)
  }

  function handleOpen() {
    startImageFlight(imgRef.current)
  }

  return (
    <article className="pcard flex flex-col rounded-[26px] bg-surface p-2.5 shadow-soft">
      <Link
        to={`/product/${product.id}`}
        state={{ product }}
        onClick={handleOpen}
        className="block rounded-[16px]"
      >
        <div className="plinth">
          {imageFailed ? (
            <div className="grid h-28 w-28 place-items-center rounded-2xl bg-black/5 text-center text-xs text-muted">
              Image unavailable
            </div>
          ) : (
            <img
              ref={imgRef}
              className="plinth-img"
              src={product.image}
              alt={product.name}
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        <div className="px-2 pt-3">
          <p className="text-[15px] font-medium leading-tight">{product.name}</p>
          <p className="mt-0.5 text-[13px] text-muted">{product.subtitle}</p>
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between px-2 pb-1 pt-3">
        <span className="font-display text-[22px] leading-none">${product.price}</span>

        <button
          onClick={handleAdd}
          aria-label={`Add ${product.name} to bag`}
          className={`add-btn ${added ? 'is-added' : ''}`}
        >
          <span className="add-glyph">{added ? '✓' : '+'}</span>
        </button>
        <span className="sr-only" aria-live="polite">
          {added ? `${product.name} added to bag` : ''}
        </span>
      </div>
    </article>
  )
}

export default ProductCard