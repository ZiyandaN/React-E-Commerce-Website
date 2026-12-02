import { useState } from 'react'
import { Link } from 'react-router-dom'

function OrderSuccess() {
  const [orderNumber] = useState(() => Math.floor(100000 + Math.random() * 900000))

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-6">
      <div className="surface w-full max-w-sm px-8 py-10 text-center">
        <div className="relative mx-auto grid h-20 w-20 place-items-center">
          <span className="ring-pulse absolute inset-0 rounded-full bg-brand/30" />
          <svg
            viewBox="0 0 56 56"
            className="relative h-20 w-20"
            fill="none"
            stroke="var(--color-brand-deep)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle className="draw-circle" cx="28" cy="28" r="25" />
            <path className="draw-check" d="M17 29l8 8 14-16" />
          </svg>
        </div>

        <h1 className="mt-6 font-display text-3xl">Order placed</h1>
        <p className="mt-2 text-sm text-muted">
          Your order number is #{orderNumber}. Keep it for your records.
        </p>

        <Link to="/" className="btn-primary mt-8 block py-2.5 text-sm">
          Continue shopping
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccess