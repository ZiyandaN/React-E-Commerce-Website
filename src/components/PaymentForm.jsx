import { useState } from 'react'
import Lock from '../assets/icons/Lock'
import CreditCard from '../assets/icons/Card'
import Calendar from '../assets/icons/Calendar'

const icon = 'flex [&>svg]:h-4 [&>svg]:w-4 [&_path]:fill-current'

function PaymentForm({ onSave, onClose }) {
    const [name, setName] = useState('')
    const [number, setNumber] = useState('')
    const [expiry, setExpiry] = useState('')
    const [cvc, setCvc] = useState('')
    const [isDefault, setIsDefault] = useState(true)
    const [error, setError] = useState('')

    const savedCards = [
        {
            id: 1,
            label: 'Mastercard ending in 4242',
            last4: '4242'
        },
       {
            id: 2,
            label: 'VISA Debit ending in 2894',
            last4: '2894'
       },
    ]

    function handleSubmit(e) {
        e.preventDefault()
        const digits = number.replaceAll(' ', '').replaceAll('-', '')
       
        if (name === '') {
            setError('Please enter the cardholder name')
            return
        }
        if (digits.length !== 16 || isNaN(digits)) {
            setError('Card number must be 16 digits')
            return
        }
        if (!/^(0[1-9]|1[0-2]) ?\/ ?(\d{2}|\d{4})$/.test(expiry)) {
            setError('Expiry date must look like MM/YY')
            return
        }
        if (cvc.length !== 3 || isNaN(cvc)) {
            setError('CVC must be 3 digits')
            return
        }

        setError('')
        onSave({ name, last4: digits.slice(-4), isDefault })
    }

    const inputBox = 
    'w-full rounded-xl bg-white py-3 text-base text-gray-700 shadow-input ring-1 ring-black/5 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-brand/50 sm:py-2.5 sm:text-sm'
    const label = 'mb-1.5 block text-xs text-gray-500'
    const heading = 'text-lg tracking-[0.2em] sm:text-[22px] sm:tracking-[0.3em]'
    const inputIcon = `${icon} pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400`

    return (
       <div className="w-[420px] max-w-full space-y-4">
        <div className="rounded-2xl bg-white px-5 py-4 shadow-soft sm:px-6">
            <h2 className={`mb-2 ${heading}`}>SELECT A CARD</h2>
            {savedCards.map((card) => (
                <button 
                    key={card.id}
                    type="button"
                    onClick={() => onSave({ name: card.label, last4: card.last4 })}
                    className="-mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-lg px-2 py-3 text-left text-sm text-gray-600 transition-colors hover:bg-black/5"
                >
                    <span className={`${icon} text-gray-500`}>
                        <CreditCard />
                    </span>
                    {card.label}
                </button>
            ))}
       </div>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-white px-5 py-6 shadow-soft sm:px-6" >
            <h2 className={`mb-5 ${heading}`}>ADD A NEW CARD</h2>

            <label className={label}>Cardholder Name</label>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Maker"
                autoComplete="off"
                className={`${inputBox} mb-4 px-3`}
            />
            
            <label className={label}>Card Number</label>
            <div className="relative mb-4">
                <span className={inputIcon}>
                    <CreditCard />
                </span>
                <input
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    placeholder="5126-5987-2214-7621"
                    autoComplete="off"
                    inputMode="numeric"
                    className={`${inputBox} pl-9 pr-3`}
                />
            </div>

            <div className="mb-4 grid grid-cols-2 gap-4">
                <div>
                    <label className={label}>Expiry Date</label>
                    <div className="relative">
                        <span className={inputIcon}>
                            <Calendar />
                        </span>
                        <input
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            placeholder="MM/YYYY"
                            autoComplete="off"
                            className={`${inputBox} pl-9 pr-3`}
                        />
                    </div>
                </div>
                    
                <div>
                    <label className={label}>CVC</label>
                    <input
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        placeholder="123"
                        autoComplete="off"
                        inputMode="numeric"
                        className={`${inputBox} px-3`}
                    />
                </div>
            </div>

            <label className="mb-6 flex items-center gap-2 text-sm">
                <input 
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="h-4 w-4 accent-[#0F8F6B]"
                />
                Save this as your default payment method
            </label>

            {error && <p className="mb-3 text-xs text-danger">{error}</p>}

            <button 
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-dark py-3 text-sm text-white transition-opacity hover:opacity-90 sm:py-2.5"
            >
                <span className={`${icon} text-white`}>
                    <CreditCard />
                </span>
                Add Payment Method
            </button>

            <div className="mt-5 flex items-center justify-between text-xs">
                <button type="button" onClick={onClose} className="py-2 pr-4">
                    Back
                </button>
                <span className="flex items-center gap-1 text-brand">
                    <span className={`${icon} [&>svg]:h-3.5 [&>svg]:w-3.5`}>
                        <Lock /> 
                    </span>
                    Secure Connection
                </span>
            </div>
        </form>
     </div>
    )
}

export default PaymentForm