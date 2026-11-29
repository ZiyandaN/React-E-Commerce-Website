function Navbar ({search, setSearch}) {
    return (
        <div className="mx-auto w-full max-w-xl">
            <p className="mb-1 text-xs text-gray-500">Search Item</p>

            <input 
            type="text"
            value={search}
            placeholder="Apple Watch, Samsung S21, Macbook Pro, ..."
            // add function 
            className="w-full rounded-lg bg-white p-2 text-xs outline-none shadow-[0_4px_16px_0_rgba(26,31,22,0.15)]"
            />
        </div>
    )
}

export default Navbar