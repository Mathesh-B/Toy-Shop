import React, { useState } from "react";
import { Link } from "react-router-dom";


const IconMenu = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const IconClose = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const IconHeart = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 21s-7-4.35-9-6.54C1.4 12.9 2 9 5 7c1.8-1 4-0.6 6 1 2-1.6 4.2-2 6-1 3 2 3.6 5.9 2 7.46C19 16.65 12 21 12 21z" />
    </svg>
);

const IconCart = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 4h-2l-1 2v2h2l3.6 7.59-1.35 2.45A1 1 0 0 0 10 19h8v-2h-7.42a.25.25 0 0 1-.23-.15L9.1 15h7.45a1 1 0 0 0 .92-.62l2-5A1 1 0 0 0 19.55 8H8.53L8 6H7z" />
    </svg>
);

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [favCount, setFavCount] = useState(2); // example counts
    const [cartCount, setCartCount] = useState(3);

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

    return (
        <header className="bg-yellow-400 fixed top-0 left-0 w-full z-50 shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-4">
                        <div className="text-2xl font-extrabold text-white select-none">JoyToy</div>
                        <div className="hidden sm:flex items-center space-x-1 text-xs bg-white/20 text-white px-2 py-0.5 rounded">
                            <span>Free shipping over ₹999</span>
                        </div>
                    </div>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center space-x-6 text-yellow-900 font-medium">
                        {navLinks.map(link => (
                            <Link key={link.name} to={link.href} className="hover:text-white transition">
                                {link.name}
                            </Link>
                        ))}

                        <button
                            onClick={() => setFavCount(c => c)}
                            className="flex items-center gap-1 text-white hover:text-yellow-900 transition relative"
                            aria-label="Favourites"
                        >
                            <IconHeart />
                            <span className="hidden sm:inline"></span>
                            <span className="ml-1 inline-flex items-center justify-center w-5 h-5 text-xs bg-white text-yellow-500 rounded-full font-semibold">
                {favCount}
              </span>
                        </button>

                        <button
                            onClick={() => setCartCount(c => c)}
                            className="flex items-center gap-1 text-white hover:text-yellow-900 transition relative"
                            aria-label="Add to cart"
                        >
                            <IconCart />
                            <span className="hidden sm:inline"></span>
                            <span className="ml-1 inline-flex items-center justify-center w-5 h-5 text-xs bg-white text-yellow-500 rounded-full font-semibold">
                {cartCount}
              </span>
                        </button>

                        <a
                            href="#"
                            className="bg-white text-yellow-500 px-4 py-1 rounded-md hover:bg-yellow-900 hover:text-white transition font-semibold"
                        >
                            Login / Register
                        </a>
                    </nav>

                </div>
            </div>
        </header>
    );
};

export default Navbar;
