import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCartItems,
  increaseQty,
  decreaseQty,
  removeItem,
} from '../features/cart/cartSlice'
import CartSummary from './CartSummary'

function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)

  return (
    <div className="flex gap-6">
      <div className="flex-1">
        <h1 className="mb-6 text-3xl font-medium reveal">Check your Bag Items</h1>

        {items.length === 0 && (
          <p className="text-sm text-gray-500">
            Your bag is empty. <Link to="/" className="underline">Go shopping</Link>
          </p>
        )}

        <div className="flex flex-col gap-4">
        {items.map((item, index) => (
            <div row-in style={{ '--i': index }}
              key={item.id}
              className="flex items-center gap-8 rounded-2xl bg-white p-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-28 shrink-0 object-contain"
              />

              <div className="min-w-0 flex-1">
                <p className="text-xl">{item.name}</p>
                <p className="text-xs text-gray-500">{item.subtitle}</p>
                <p className="mt-2 line-clamp-1 text-xs">{item.description}</p>

                <div className="mt-4 flex items-center justify-end gap-3 text-base">
                  {item.quantity === 1 ? (
                    <button
                      onClick={() => dispatch(removeItem(item.id))}
                      aria-label={`Remove ${item.name} from bag`}
                      className="text-red-700"
                    >
                      −
                    </button>
                  ) : (
                    <button
                      onClick={() => dispatch(decreaseQty(item.id))}
                      aria-label="Decrease quantity"
                      className="text-gray-700"
                    >
                      −
                    </button>
                  )}

                  <span key={item.quantity} className="tick">{item.quantity}</span>

                  <button
                    onClick={() => dispatch(increaseQty(item.id))}
                    aria-label="Increase quantity"
                    className="text-shadow-green-500"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CartSummary checkout />
    </div>
  )
}

export default Cart
