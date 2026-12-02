import { useState } from 'react'
import Lock from '../assets/icons/Lock'

function AddressForm({ onSave, onClose }) {
    const [name, setName] = useState('')
    const [street, setStreet] = useState('')
    const [city, setCity] = useState('') 
    const [state, setState] = useState('')
    const [country, setCountry] = useState('')
    const [isDefault, setIsDefault] = useState(true)
    const [error, setError] = useState('')

    function handleSubmit(e) {
        e.preventDefault()

        if (name === '' || street === '' || city === '' || state === '' || country === '') {
            setError('Please fill in all fields')
            return
        }
        setError('')
        onSave({ name, street, city, state, country, isDefault })
    }
    
    const inputBox =
    'mb-4 w-full rounded-xl bg-white px-3 py-3 text-base text-gray-700 shadow-input ring-1 ring-black/5 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-brand/50 sm:py-2.5 sm:text-sm'
    const label = 'mb-1.5 text-xs text-gray-500'

    return (
        <form
            onSubmit={handleSubmit}
            className="w-[420px] max-w-full rounded-2xl bg-white px-5 py-6 shadow-soft sm:px-6"
        >
            <p className={label}>Shipping Name</p>
            <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Maker"
            className={inputBox}
            />

            <p className={label}>Street Name</p>
            <input
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="123 Plae Grond Stret"
            className={inputBox}
            />

            <p className={label}>City</p>
            <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Vermont"
            className={inputBox}
            />

            <p className={label}>State / Province</p>
            <input
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="California"
            className={inputBox}
            />

            <p className={label}>Country</p>
            <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="United States of America"
            className={inputBox}
            />

            <label className="mb-6 flex items-center gap-2 text-sm">
                <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
                className="h-4 w-4 accent-[#0F8F6B]"
                />
                Save this as your default address
            </label>

            {error && <p className="mb-2 text-xs text-danger">{error}</p>}

            <button type="submit" className="w-full rounded-xl bg-dark py-3 text-sm text-white transition-opacity hover:opacity-90 sm:py-2.5">
                Add Address
            </button>

            <div className="mt-5 flex items-center justify-between text-xs">
                <button type="button" onClick={onClose} className="py-2 pr-4">
                    Back
                </button>
                <span className="flex items-center gap-1 text-brand">
                    <span className="flex [&>svg]:h-3.5 [&>svg]:w-3.5 [&_path]:fill-current">
                    <Lock />
                    </span>
                    Secure Connection
               </span>
            </div>
        </form>
    )
}
export default AddressForm
