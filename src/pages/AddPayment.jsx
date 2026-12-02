import { useNavigate } from 'react-router-dom'
import PaymentForm from '../components/PaymentForm'

function AddPayment() {
    const navigate = useNavigate()

    function handleSave(card) {
        localStorage.setItem('checkoutLast4', card.last4)
        navigate('/checkout')
    }

    return (
        <div className="flex min-h-[80vh] items-center justify-center p-6">
            <PaymentForm onSave={handleSave} onClose={() => navigate('/checkout')} />
        </div>
    )
}

export default AddPayment