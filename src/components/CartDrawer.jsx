import React from "react";
import { useCart } from "../context/CartContext";

const CartDrawer = ({ isOpen, toggleCart }) => {
  const { cart, removeFromCart, clearCart } = useCart();

  const totalPrice = cart.reduce(
    (acc, item) => acc + parseInt(item.price.replace("₹", "").replace(",", "")) * item.qty,
    0
  );

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleCart}
      ></div>

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center border-b p-4">
          <h2 className="text-xl font-bold text-gray-800">Your Cart</h2>
          <button
            onClick={toggleCart}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <p className="text-lg">Your cart is empty!</p>
          </div>
        ) : (
          <>
            <div className="p-4 space-y-4 overflow-y-auto max-h-[70vh]">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-gray-100 rounded-lg p-2"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 px-3">
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="text-yellow-600 font-bold text-sm">{item.price}</p>
                    <p className="text-gray-500 text-xs">Qty: {item.qty}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm font-bold hover:text-red-700"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t p-4">
              <div className="flex justify-between mb-4">
                <span className="font-semibold text-gray-700">Total:</span>
                <span className="font-bold text-yellow-600 text-lg">₹{totalPrice}</span>
              </div>
              <button
                onClick={clearCart}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg mb-2 transition"
              >
                Clear Cart
              </button>
              <button
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 rounded-lg transition"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
