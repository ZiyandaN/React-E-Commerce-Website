import { Link } from "react-router-dom"

function OrderSuccess() {
    return (
        <div className="flex min-h-[80vh] items-center justify-center p-6">
            <div className="w-full max-w-sm rounded-lg bg-white p-8 text-center shadow-[0_4px_16px_0px_rgba(26,31,22,0.15)]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-3xl text-white">
                    ✓
                </div>
                <h1 className="mt-4 text-xl font-semibold">Order placed!</h1>
                <p className="mt-1 text-xs text-gray-500">Thank you for your purchase.</p>
                <Link to="/" className="mt-6 vlock rounded-lg bg-dark p-2 text-xs text-white">
                Continue shopping
                </Link>
            </div>
        </div>
    )
}
export default OrderSuccess