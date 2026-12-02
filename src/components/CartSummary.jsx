import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  selectCartItems,
  selectCartTotalPrice,
} from '../features/cart/cartSlice'
import ShoppingBag from '../assets/icons/ShoppingBag'

// checkout = true  -> bag page: total + Checkout button
// checkout = false -> dashboard: View Bag button
function CartSummary({ checkout = false }) {
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotalPrice)

  return (
    <aside className="w-56 shrink-0 border-l-2 border-gray-400 pl-6">
      <h2 className="mb-4 text-center text-2xl font-medium">Bag</h2>

      <div className="flex flex-wrap justify-center gap-2">
        {items.map((item) => (
          <div key={item.id} className="relative rounded-lg bg-white p-1">
            <img
              src={item.image}
              alt={item.name}
              className="h-12 w-12 object-contain"
            />
            <span className="absolute -right-1 -top-1 rounded-full bg-dark px-1 text-[10px] text-white">
              {item.quantity}
            </span>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <p className="text-center text-xs text-gray-500">Your bag is empty.</p>
      )}

      {checkout && (
        <p className="mt-4 text-center text-xs">
          Bag Total: ${' '}
          {total.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>
      )}

      {(!checkout || items.length > 0) && (
        <Link
          to={checkout ? '/checkout' : '/cart'}
          className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-lg bg-dark px-4 py-2 text-xs text-white"
        >
          <ShoppingBag />
          {checkout ? 'Checkout' : 'View Bag'}
        </Link>
      )}
    </aside>
  )
}

export default CartSummary