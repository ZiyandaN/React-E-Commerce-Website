import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectCartItems, selectCartTotalPrice, increaseQty, decreaseQty } from '../features/cart/cartSlice'
import AddressForm from '../components/AddressForm'
import PaymentForm from '../components/PaymentForm'
import Card from '../assets/icons/Card.jsx'
import Gift from '../assets/icons/Gift.jsx'


function Checkout() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const cartItems = useSelector(selectCartItems)
    const itemsTotal = useSelector(selectCartTotalPrice)

    const [address, setAddress] = useState({
        name: 'John Maker' ,
        street: '123 Plae Grond Stret' ,
        city: 'Vermont' ,
        state: 'California' ,
        country: 'United States of America' ,
    })
    const [card, setCard] = useState({ name: 'John Maker' , last4: '1252' })
    const giftCardBalance = 53.21
    const giftCardUsed = 0.00
    const [showAddres, setShowAddress] = useState(false)
    const [showPayment, setShowPayment] = useState(false)

    const shipping = 6.99
    const gst = itemsTotal * 0.13
    const orderTotal = itemsTotal + shipping + gst - giftCardUsed

    function saveAddress(newAddress) {
        setAddress(newAddress)
        setShowAddress(false)
    }

    function saveCard(newCard) {
        setCard(newCard)
        setShowPayment(false)
    }

    function placeOrder() {
        navigate('/order-success')
    }

    const card_ = 'rounded-lg bg-white px-6 py-11'
    const changeBtn = 'self-start rounded-lg border border-black px-5 py-1.5 text-xs'

    return (
        <div className="p-5">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row px-6 py-6">
              <div className="flex-1 space-y-4">
                <div className={card_}>
                    <div className="flex justify-between">
                        <h2 className="text-xl tracking-[0.3em]">SHIPPING ADDRESS</h2>
                        <button onClick={() => setShowAddress(true)} className={changeBtn}>
                            Change
                        </button>
                    </div>
                    <p className="mt-2 text-base">{address.name}</p>
                    <p className="text-sm">{address.street}</p>
                    <p className="text-sm">
                        {address.city}, {address.state}
                        </p>
                    <p className="text-sm">{address.country}</p>
                </div>

                <div className={card_}>
                    <div className="flex justify-between">
                        <h2 className="text-xl tracking-[0.3em]">PAYMENT METHOD</h2>
                        <button onClick={() => setShowPayment(true)} className={changeBtn}>
                            Change
                        </button>
                    </div>
                    <p className="mt-2 flex items-center gap-2 text-sm">
                       <div className="w-5 shrink-0 [&_svg]:w-full [&_svg]:h-full"> <Card /></div>Mastercard<span className="text-gray-500"> ending in {card.last4}</span>
                        </p>
                    <p className="flex items-center gap-2 text-sm">
                        <Gift /> $ {giftCardBalance.toFixed(2)} <span className="text-gray-500">gift card balance</span>
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                        <input type="checkbox" checked readOnly className="accent-green-700" />
                    <p>Billing address same as Shipping Address</p>
                </div>
                </div>
              <div className={card_}>
                <h2 className="mb-2 text-xl tracking-[0.3em]">REVIEW YOUR BAG</h2>

                {cartItems.length === 0 && (
                    <p className="text-sm text-gray-500">Your bag is empty.</p>
                )}

                {cartItems.map((item) => (
                    <div key={item.id} 
                    className="flex items-center gap-6 border-b p-10">
                        <img
                         src={item.image} 
                         alt={item.name} 
                         className="h-45 w-40 object-contain"
                         />
                        <div className="flex-1 justify-items">
                            <p className="text-2xl py-4">{item.name}</p>
                            <p className="text-md text-gray-500">{item.subtitle}</p>
                            <p className="text-sm text-black">
                                {item.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
                                </p>
                                <p className="text-xl py-4 text-green-700">★ ★ ★ ★ ☆ {item.rating || '4.5 / 5'}</p>
                               <div className="mt-1 flex items-center justify-between">
                                    <p className="text-md py-4"> ${item.price} x {item.quantity}</p>
                        <div className="flex items-center gap-3">
                            <button style={{ color: "red" }} onClick={() =>
                                dispatch(decreaseQty(item.id))}>-</button>
                                <span>{item.quantity}</span>
                                <button className="text-green-700" onClick={() => 
                                    dispatch(increaseQty(item.id))}>+</button>
                                 </div>
                             </div>
                       </div>
                       </div>
                ))}
                            
                      </div>
                </div>

             <div className ="h-fit w-full rounded-lg bg-white px-6 py-4 md:w-60">
                <h2 className="mb-2 text-xl font-medium">Order Summary</h2>
                <div className="flex justify-between text-base">
                    <span>Items</span>
                    <span>${itemsTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span>Estimated GST:</span>
                    <span>${gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span>Gift Card:</span>
                    <span>${giftCardUsed.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-400 my-2 flex justify-between shadow-red text-danger">
                    <span>Order Total:</span>
                    <span>${orderTotal.toFixed(2)}</span>
                </div>
                <button
                    onClick={placeOrder}
                    className="mt-3 w-full rounded-lg bg-dark p-2 text-sm text-white"
                >
                    Place your order
                </button>
                <button 
                    onClick={() => navigate(-1)}
                    className="border rounded-lg px-4 py-1 mt-3 float-right"
                >
                   &lt; Back
                </button>
            </div>
        </div>

        {showAddres && (
            <div className ="fixed inset-0 z-10 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                <AddressForm onSave={saveAddress} onClose={() => setShowAddress(false)} />
            </div>
        )}

        {showPayment && (
            <div className ="fixed inset-0 z-10 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:items-center">
                <PaymentForm onSave={saveCard} onClose={() => setShowPayment(false)} />
            </div>
        )}
    </div>
    );
}   

export default Checkout