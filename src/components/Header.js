import { useState } from "react";

export default function Header({ onLoginClick }) {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <header className="bg-white px-6 py-3 shadow-sm relative">

     
      <div className="hidden md:flex items-center gap-6">
        <span className="text-blue-600 font-bold text-xl">SHOP</span>

        <div className="flex-1">
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="w-full bg-gray-100 px-3 py-2 rounded-md outline-none"
          />
        </div>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <button onClick={onLoginClick}>Login</button>
          <button>Cart</button>
          <button className="hidden lg:block">Become a Seller</button>
        </nav>
      </div>

      <div className="md:hidden flex justify-between">
        <button onClick={() => setToggleMenu(!toggleMenu)}>☰</button>
        <span className="font-semibold">Shop</span>
      </div>

      {toggleMenu && (
        <nav className="md:hidden absolute left-0 top-full w-full bg-white shadow-md">
          <ul>
            <li className="px-6 py-3" onClick={onLoginClick}>Login</li>
            <li className="px-6 py-3">Cart</li>
            <li className="px-6 py-3">Become a Seller</li>
          </ul>
        </nav>
      )}
    </header>
  );
}
