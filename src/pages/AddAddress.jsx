import {useNavigate} from "react-router-dom"
import AddressForm from "../components/AddressForm"

function AddAddress() {
    const navigate = useNavigate()

    function handleSave(address) {
        localStorage.setItem('checkoutAddress', JSON.stringify(address))
        navigate('/checkout')
    }

    return (
        <div className="flex min-h-[80vh] items-center justify-center p-6">
            <AddressForm onSave={handleSave} onClose={() => navigate('/checkout')} /> 
        </div>
    )
}

export default AddAddress