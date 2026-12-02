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
    'mb-4 w-full rounded-lg bg-white px-3 py-2.5 text-sm text-gray-700 shadow-[0_2px_8px_0_rgba(26,31,22,0.15)] outline-none placeholder:text-gray-400'

    return (
        <form
            onSubmit={handleSubmit}
            className="w-[420px] max-w-full rounded-lg bg-white px-6 py-6"
        >
            <p className="mb-1 text-[10px] text-gray-500">Shipping Name</p>
            <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Maker"
            className={inputBox}
            />

            <p className="mb-1 text-[10px] text-gray-500">Street Name</p>
            <input
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="123 Plae Grond Stret"
            className={inputBox}
            />

            <p className="mb-1 text-[10px] text-gray-500">City</p>
            <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Vermont"
            className={inputBox}
            />

            <p className="mb-1 text-[10px] text-gray-500">State / Province</p>
            <input
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="California"
            className={inputBox}
            />

            <p className="mb-1 text-[10px] text-gray-500">Country</p>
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
                style={{ accentColor: '#0f8f6B'}}
                />
                Save this as your default address
            </label>

            {error && <p className="mb-2 text-xs text-danger">{error}</p>}

            <button type="submit" className="w-full rounded-lg bg-dark py-2.5 text-sm text-white">
                Add Address
            </button>

            <div className="mt-5 flex items-center justify-between text-[11px]">
                <button type="button" onClick={onClose}>
                    Back
                </button>
                <span className="flex items-center gap-1" style={{ color : '#02D693' }}>
                    <span className="flex [&>svg]:h-3.5 [&>svg]:w-3.5 [&_path:fill-current">
                    <Lock />
                    </span>
                    Secure Connection
               </span>
            </div>
        </form>
    )
}
export default AddressForm