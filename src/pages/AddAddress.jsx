import {useNavigate} from "react-router-dom"
import AddressForm from "../components/AddressForm"

function AddAddress() {
    const navigate = useNavigate()

    function handleSave(address) {
        console.log('Saved address:', address)
        navigate('/')
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-page p-6">
            <AddressForm onSave={handleSave} onClose={() => navigate(-1)} /> 
        </div>
    )
}

export default AddAddress