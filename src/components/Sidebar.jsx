import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartItems } from '../features/cart/cartSlice'
import Logo from '../assets/icons/Logo'
import Menu from '../assets/icons/Menu'
import Store from '../assets/icons/Store'
import ShoppingBag from '../assets/icons/ShoppingBag'
import Logout from '../assets/icons/Logout'

const links = [
  { to: '/', label: 'Dashboard', Icon: Store },
  { to: '/cart', label: 'Bag', Icon: ShoppingBag },
]

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const items = useSelector(selectCartItems)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const row = 'relative flex items-center gap-3 rounded-2xl p-2 transition-colors'

  return (
    <aside
      className={`surface m-2 flex shrink-0 flex-col justify-between p-2 transition-[width] duration-300 ease-out md:m-4 ${
        isOpen ? 'w-44' : 'w-14 md:w-[72px]'
      }`}
    >
      <nav className="flex flex-col gap-4" aria-label="Main">
        <div className="p-2 text-brand">
          <Logo />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Collapse menu' : 'Expand menu'}
          aria-expanded={isOpen}
          className={`${row} text-muted hover:bg-black/5`}
        >
          <Menu />
          {isOpen && <span className="text-sm">Menu</span>}
        </button>

        {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            title={label}
            data-bag-target={to === '/cart' ? 'true' : undefined}
            className={({ isActive }) =>
              `${row} ${
                isActive
                  ? 'bg-dark text-white shadow-[0_8px_16px_-6px_rgba(26,31,22,0.5)]'
                  : 'text-muted hover:bg-black/5 hover:text-ink'
              }`
            }
          >
            <Icon />
            {isOpen && <span className="text-sm">{label}</span>}
            {to === '/cart' && count > 0 && (
              <span
                key={count}
                className="badge-pop absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-medium text-white"
              >
                {count}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        title="Log out"
        className={`${row} text-danger hover:bg-danger/10`}
      >
        <Logout />
        {isOpen && <span className="text-sm">Log out</span>}
      </button>
    </aside>
  )
}

export default Sidebar