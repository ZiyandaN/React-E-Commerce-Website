import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addItem } from '../features/cart/cartSlice'

function ProductCard({ product }) {
 
  const dispatch = useDispatch()

  return (
    <div className="rounded-lg bg-white p-3">

    
      <Link to={`/product/${product.id}`} state={{ product }}>
        <img
          src={product.image}
          alt={product.name}
          className="h-32 w-full object-contain"
        />
        <p className="mt-2 text-xs font-semibold">{product.name}</p>
        <p className="text-[10px] text-gray-500">{product.subtitle}</p>
      </Link>

      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs font-bold">${product.price}</span>

       
        <button
          onClick={() => dispatch(addItem(product))}
          aria-label={`Add ${product.name} to bag`}
          className="rounded bg-dark px-2 py-1 text-xs text-white"
        >
          +
        </button>
      </div>
    </div>
  )
}

export default ProductCard