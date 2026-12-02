import { Link, useLocation, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { products } from '../data/products'
import { addItem } from '../features/cart/cartSlice'
import CartSummary from './CartSummary'
import { flyToBag } from '../lib/motion'
import  AnimatedMoney  from '../components/AnimatedMoney'

function ProductDetail() {
  const dispatch = useDispatch()
  const { id } = useParams()
  const location = useLocation()

  const product =
    products.find((p) => p.id === id) ?? location.state?.product

  if (!product) {
    return (
      <div>
        <p className="text-sm">Product not found.</p>
        <Link to="/" className="text-xs underline">Back to dashboard</Link>
      </div>
    )
  }

  return (
    <div className="flex gap-4">
      {/* Left: the product */}
      <div className="min-w-0 flex-1">
        <Link to="/" className="text-xs text-gray-500">&larr; Back</Link>

        <div className="mt-4 flex flex-col gap-6 rounded-lg bg-white p-4 md:flex-row">
          <img data-flight-target
            src={product.image}
            alt={product.name}
            className="h-56 w-full object-contain md:w-56"
          />

          <div className="flex-1 stagger">
            <h1 className="text-xl font-semibold">{product.name}</h1>
            <p className="text-sm text-gray-500">{product.subtitle}</p>
           <AnimatedMoney value={Number(product.price)} />

            <button 
              onClick={() => { const target = document.querySelector('[data-flight-target]'); if (target) flyToBag(target); dispatch(addItem(product));}}
              className="mt-4 rounded bg-dark px-4 py-2 text-xs text-white"
            >
              Add to Bag
            </button>
          </div>
        </div>

        <h2 className="mt-6 text-sm font-semibold">Description</h2>
        <p className="mt-2 whitespace-pre-line text-xs text-gray-600">
          {product.description}
        </p>
      </div>

      {/* bag */}
      <CartSummary />
    </div>
  )
}

export default ProductDetail