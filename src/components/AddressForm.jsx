import { useState } from 'react'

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
    
    return (
        <form
            onSubmit={handleSubmit}
            className="w-80 rounded-lg bg-white p-6 shadow-[0_4px_16px_0_rgba(26,31,22,0.15)]"
        >
            <p className="text-[10px] text-gray-500">Shipping Name</p>
            <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Maker"
            className="mb-3 w-full rounded-lg p-2 text-xs shadow-[0_2px_6px_0_rgba(26,31,22,0.15)] outline-none"
            />

            <p className="text-[10px] text-gray-500">Street Name</p>
            <input
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="123 Plae Grond Stret"
            className="mb-3 w-full rounded-lg p-2 text-xs shadow-[0_2px_6px_0_rgba(26,31,22,0.15)] outline-none"
            />

            <p className="text-[10px] text-gray-500">City</p>
            <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Vermont"
            className="mb-3 w-full rounded-lg p-2 text-xs shadow-[0_2px_6px_0_rgba(26,31,22,0.15)] outline-none"
            />

            <p className="text-[10px] text-gray-500">State / Province</p>
            <input
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="California"
            className="mb-3 w-full rounded-lg p-2 text-xs shadow-[0_2px_6px_0_rgba(26,31,22,0.15)] outline-none"
            />

            <p className="text-[10px] text-gray-500">Country</p>
            <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="United States of America"
            className="mb-3 w-full rounded-lg p-2 text-xs shadow-[0_2px_6px_0_rgba(26,31,22,0.15)] outline-none"
            />

            <label className="mb-4 flex gap-2 text-[10px]">
                <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
                />
                Save this as your default address
            </label>

            {error && <p className="mb-2 text-[10px] text-danger">{error}</p>}

            <button type="submit" className="w-full rounded-lg bg-dark p-2 text-xs text-white">
                Add Address
            </button>

            <div className="mt-3 flex justify-between  text-[10px]">
                <button type="button" onClick={onClose} className="text-gray-500">
                    Back
                </button>
                <span className="text-brand">Secure Connection</span>
            </div>
        </form>
    )
}
export default AddressForm