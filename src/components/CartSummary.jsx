import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  selectCartItems,
  selectCartTotalPrice,
} from '../features/cart/cartSlice'

function CartSummary() {
 


  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotalPrice)

  return (
    <aside className="w-56 shrink-0 border-l border-gray-300 pl-4">
      <h2 className="mb-3 text-center text-sm font-semibold">Bag</h2>

    
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <div key={item.id} className="relative rounded bg-white p-1">
            <img
              src={item.image}
              alt={item.name}
              className="h-10 w-10 object-contain"
            />
            <span className="absolute -right-1 -top-1 rounded-full bg-dark px-1 text-[10px] text-white">
              {item.quantity}
            </span>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <p className="text-xs text-gray-500">Your bag is empty.</p>
      )}

      <p className="mt-3 text-xs">Total: ${total.toFixed(2)}</p>

      {/* go to cart pg */}
      <Link
        to="/cart"
        className="mt-2 block rounded bg-dark p-2 text-center text-xs text-white"
      >
        View Bag
      </Link>
    </aside>
  )
}

export default CartSummary