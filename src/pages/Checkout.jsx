import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectCartItems, selectCartTotalPrice, increaseQty, decreaseQty } from '../features/cart/cartSlice'
import AddressForm from '../components/AddressForm'
import PaymentForm from '../components/PaymentForm'
import AnimatedMoney from '../components/AnimatedMoney'
import Card from '../assets/icons/Card.jsx'
import Gift from '../assets/icons/Gift.jsx'

function Checkout() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const cartItems = useSelector(selectCartItems)
    const itemsTotal = useSelector(selectCartTotalPrice)

    const [address, setAddress] = useState({
        name: 'John Maker',
        street: '123 Plae Grond Stret',
        city: 'Vermont',
        state: 'California',
        country: 'United States of America',
    })
    const [card, setCard] = useState({ name: 'John Maker', last4: '1252' })
    const giftCardBalance = 53.21
    const giftCardUsed = 0.0
    const [showAddress, setShowAddress] = useState(false)
    const [showPayment, setShowPayment] = useState(false)
    const [placing, setPlacing] = useState(false)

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
        if (placing) return
        setPlacing(true)
        setTimeout(() => navigate('/order-success'), 1100)
    }

    const card_ = 'surface px-7 py-7'
    const changeBtn = 'btn-ghost self-start px-5 py-1.5 text-xs'

    return (
        <div className="p-5">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 md:flex-row">
                <div className="stagger flex-1 space-y-4">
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
                        <div className="mt-2 flex items-center gap-2 text-sm">
                            <div className="w-5 shrink-0 [&_svg]:h-full [&_svg]:w-full">
                                <Card />
                            </div>
                            Mastercard<span className="text-gray-500"> ending in {card.last4}</span>
                        </div>
                        <p className="flex items-center gap-2 text-sm">
                            <Gift /> $ {giftCardBalance.toFixed(2)}{' '}
                            <span className="text-gray-500">gift card balance</span>
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                            <input type="checkbox" checked readOnly className="accent-green-700" />
                            <p>Billing address same as Shipping Address</p>
                        </div>
                    </div>

                    <div className={card_}>
                        <h2 className="mb-2 text-xl tracking-[0.3em]">REVIEW YOUR BAG</h2>

                        {cartItems.length === 0 && (
                            <p className="text-sm text-gray-500">Your bag is empty.</p>
                        )}

                        {cartItems.map((item, index) => (
                            <div
                                key={item.id}
                                style={{ '--i': index }}
                                className="row-in flex items-center gap-6 border-b border-black/5 p-6"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-45 w-40 object-contain"
                                />
                                <div className="flex-1">
                                    <p className="py-4 text-2xl">{item.name}</p>
                                    <p className="text-md text-gray-500">{item.subtitle}</p>
                                    <p className="text-sm text-black">
                                        {item.description ||
                                            'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
                                    </p>
                                    <p className="py-4 text-xl text-green-700">
                                        {['★', '★', '★', '★', '☆'].map((star, i) => (
                                            <span key={i} className="star-in" style={{ '--i': i }}>
                                                {star}{' '}
                                            </span>
                                        ))}
                                        {item.rating || '4.5 / 5'}
                                    </p>
                                    <div className="mt-1 flex items-center justify-between">
                                        <p className="text-md py-4">
                                            ${item.price} x{' '}
                                            <span key={item.quantity} className="tick">
                                                {item.quantity}
                                            </span>
                                        </p>
                                        <div className="flex items-center gap-3">
                                            <button
                                                style={{ color: 'red' }}
                                                onClick={() => dispatch(decreaseQty(item.id))}
                                            >
                                                -
                                            </button>
                                            <span key={item.quantity} className="tick">
                                                {item.quantity}
                                            </span>
                                            <button
                                                className="text-green-700"
                                                onClick={() => dispatch(increaseQty(item.id))}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="surface reveal-late h-fit w-full px-6 py-6 lg:w-64 lg:shrink-0">
                    <h2 className="mb-2 text-xl font-medium">Order Summary</h2>
                    <div className="flex justify-between text-base">
                        <span>Items</span>
                        <span>$<AnimatedMoney value={itemsTotal} /></span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Shipping</span>
                        <span>$<AnimatedMoney value={shipping} /></span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Estimated GST:</span>
                        <span>$<AnimatedMoney value={gst} /></span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Gift Card:</span>
                        <span>$<AnimatedMoney value={giftCardUsed} /></span>
                    </div>
                    <div className="my-2 flex justify-between border-t border-gray-400 pt-2 text-danger">
                        <span>Order Total:</span>
                        <span>$<AnimatedMoney value={orderTotal} /></span>
                    </div>
                    <button
                        onClick={placeOrder}
                        disabled={placing}
                        className="btn-primary mt-4 flex w-full items-center justify-center gap-2 py-2.5 text-sm"
                    >
                        {placing ? (
                            <>
                                <span className="spinner" /> Placing order
                            </>
                        ) : (
                            'Place your order'
                        )}
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        disabled={placing}
                        className="btn-ghost float-right mt-3 px-4 py-1 text-sm"
                    >
                        &lt; Back
                    </button>
                </div>
            </div>

            {showAddress && (
                <div className="modal-bg fixed inset-0 z-10 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <AddressForm onSave={saveAddress} onClose={() => setShowAddress(false)} />
                </div>
            )}

            {showPayment && (
                <div className="modal-bg fixed inset-0 z-10 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:items-center">
                    <PaymentForm onSave={saveCard} onClose={() => setShowPayment(false)} />
                </div>
            )}
        </div>
    )
}

export default Checkout