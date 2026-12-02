import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import CartSummary from './components/CartSummary'
import Cart from './components/Cart'
import ProductDetail from './components/ProductDetail'
import AddAddress from './pages/AddAddress'
import AddPayment from './pages/AddPayment'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'

function App() {
  const [search, setSearch] = useState('')

  return (
    <div className="flex min-h-screen bg-page">
    <Sidebar />

      <div className="flex-1 p-4">
        <Routes>
          
          <Route
            path="/"
            element={
              <>
                <Navbar search={search} setSearch={setSearch} />
                <div className="mt-6 flex gap-4">
                  <div className="flex-1">
                    <ProductList search={search} />
                  </div>
                  <CartSummary />
                </div>
              </>
            }
          />

          
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/add-payment" element={<AddPayment />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
