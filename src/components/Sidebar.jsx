import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/icons/Logo'
import Menu from '../assets/icons/Menu'
import Store from '../assets/icons/Store'
import ShoppingBag from '../assets/icons/ShoppingBag'
import Logout from '../assets/icons/Logout'

function Sidebar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className={`m-4 flex flex-col justify-between rounded-lg bg-white p-2 ${isOpen ? 'w-44' : 'w-[72px]'}`}>
            <div className="flex flex-col gap-4">
                <div className="p-2 text-brand">
                    <Logo />
                </div>
                <button onClick={() => setIsOpen(!isOpen)} className="flex gap-3 p-2 text-gray-500">
                    <Menu />
                    {isOpen && <span>Menu</span>}
                    </button>
                    <Link to="/" className="flex gap-3 rounded-lg bg-dark p-2 text-white">
                    <Store />
                    {isOpen && <span>Dashboard</span>}
                    </Link>

                    <Link to="/cart" className="flex gap-3 p-2 text-gray-500">
                    <ShoppingBag />
                    {isOpen && <span>Bag</span>}
                    </Link>
                 </div>

                <button className="flex gap-3 p-2 text-danger">
                    <Logout />
                    {isOpen && <span>Log out</span>}
                </button>
            </div>
    )
}

export default Sidebar;