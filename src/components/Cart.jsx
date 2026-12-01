import React from 'react'

import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCartItems,
  selectCartTotalPrice,
  increaseQty,
  decreaseQty,
  removeItem,
} from '../features/cart/cartSlice'

function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotalPrice)

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-lg font-semibold">Check your Bag Items</h1>

    
      {items.length === 0 && (
        <p className="text-sm text-gray-500">
          Your bag is empty. <Link to="/" className="underline">Go shopping</Link>
        </p>
      )}

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 rounded-lg bg-white p-3">
            <img src={item.image} alt={item.name} className="h-20 w-20 object-contain" />

            <div className="flex-1">
              <p className="text-sm font-semibold">{item.name}</p>
              <p className="text-xs text-gray-500">{item.subtitle}</p>
              <p className="mt-1 text-sm font-bold">${item.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                aria-label="Decrease quantity"
                className="rounded bg-gray-200 px-2"
              >
                -
              </button>
              <span className="w-6 text-center text-sm">{item.quantity}</span>
              <button
                onClick={() => dispatch(increaseQty(item.id))}
                aria-label="Increase quantity"
                className="rounded bg-gray-200 px-2"
              >
                +
              </button>
            </div>

            <button
              onClick={() => dispatch(removeItem(item.id))}
              className="text-xs text-danger"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

  
      {items.length > 0 && (
        <div className="mt-4 flex items-center justify-between rounded-lg bg-white p-3">
          <p className="text-sm font-semibold">Bag Total: ${total.toFixed(2)}</p>
          <Link
            to="/checkout"
            className="rounded bg-dark px-4 py-2 text-xs text-white"
          >
            Checkout
          </Link>
        </div>
      )}
    </div>
  )
}

export default Cart

