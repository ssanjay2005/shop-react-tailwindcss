import { useState } from "react";

export default function Header() {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <header className="bg-white px-6 py-3 shadow-sm relative">

      {/* ===== Desktop Navbar ===== */}
      <div className="hidden md:flex items-center gap-6">

        {/* Logo */}
        <div className="flex flex-col leading-none">
          <span className="text-blue-600 font-bold text-xl">ChatBox</span>
          <span className="text-xs text-gray-500">
            Explore <span className="text-yellow-500 font-semibold">Plus</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1">
          <div className="flex items-center bg-gray-100 rounded-md px-3">
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full bg-transparent outline-none py-2 text-sm"
            />
          </div>
        </div>

        {/* Right Menu */}
        <nav className="flex items-center gap-6 text-sm font-medium text-black">
          <button>Login</button>
          <button>Cart</button>
          <button className="hidden lg:block">Become a Seller</button>
          <button className="text-xl">⋮</button>
        </nav>
      </div>

      {/* ===== Mobile Header ===== */}
      <div className="md:hidden flex items-center justify-between">
        <button onClick={() => setToggleMenu(!toggleMenu)}>☰</button>
        <span className="font-semibold text-black">Shop</span>
      </div>

      {/* ===== Mobile Menu ===== */}
      {toggleMenu && (
        <nav className="md:hidden absolute left-0 top-full w-full bg-white shadow-md">
          <ul className="flex flex-col text-black">
            <li className="px-6 py-3">Login</li>
            <li className="px-6 py-3">Cart</li>
            <li className="px-6 py-3">Become a Seller</li>
          </ul>
        </nav>
      )}
    </header>
  );
}
