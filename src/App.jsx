import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import ProductList from './components/productList'
import CartSummary from './components/CartSummary'
import Cart from './components/Cart'
import ProductDetail from './components/ProductDetail'
import AddAddress from './pages/AddAddress'
import AddPayment from './pages/AddPayment'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import FlightLayer from './components/FlightLayer'

function App() {
  const [search, setSearch] = useState('')

  return (
    <div className="min-h-dvh bg-page text-dark antialiased md:flex">
      <div className="flex min-h-screen bg-page">
  <FlightLayer />
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 pb-28 pt-5 sm:px-6 md:px-8 md:pb-8 md:pt-6">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar search={search} setSearch={setSearch} />
                <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:gap-8">
                  <div className="min-w-0 flex-1">
                    <ProductList search={search} />
                  </div>
                  <div className="hidden lg:flex">
                    <CartSummary />
                  </div>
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
      </main>
    </div>
    </div>
  )
}

export default App

