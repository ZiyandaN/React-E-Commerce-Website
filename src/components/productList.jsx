import React from 'react'

import { products } from '../data/products'
import ProductCard from "./productCard";

function ProductList({ search = '' }) {


  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      
      {filtered.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}

      
      {filtered.length === 0 && (
        <p className="text-sm text-gray-500">No products found.</p>
      )}
    </div>
  )
}

export default ProductList
