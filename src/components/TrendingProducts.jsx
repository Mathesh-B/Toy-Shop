import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Remote Control Car", price: "₹1,299", img: "/images/toy1.jpg", description: "High-speed RC car with rechargeable battery." },
  { id: 2, name: "LEGO City Set", price: "₹2,499", img: "/images/toy2.jpg", description: "Creative LEGO building set for endless fun." },
  { id: 3, name: "Hot Wheels Track Set", price: "₹999", img: "/images/toy3.jpg", description: "Super-fast Hot Wheels racing set." },
  { id: 4, name: "Teddy Bear Plush", price: "₹799", img: "/images/toy4.jpg", description: "Soft and cuddly teddy bear." },
  { id: 5, name: "Puzzle Brain Teaser", price: "₹499", img: "/images/toy5.jpg", description: "Fun and challenging puzzle toy." },
  { id: 6, name: "Action Figure Collectible", price: "₹1,099", img: "/images/toy6.jpg", description: "Detailed collectible figure." },
  { id: 7, name: "Educational Robot Kit", price: "₹3,299", img: "/images/toy7.jpg", description: "STEM-based robot kit for kids." },
  { id: 8, name: "Building Blocks Set", price: "₹699", img: "/images/toy8.jpg", description: "Colorful blocks for creative play." },
];

const TrendingProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useCart();
  const [showModal, setShowModal] = useState(false);

  const openModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setSelectedProduct(null), 200); // delay unmount for smooth fade-out
  };

  return (
    <section className="py-16 bg-gray-50" id="trending">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Trending Products
        </h2>
        <p className="text-gray-600 mb-10">
          Check out the hottest toys that everyone is loving right now!
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-56 object-cover rounded-t-xl"
                onClick={() => openModal(product)}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-yellow-600 font-bold mt-2">{product.price}</p>
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-yellow-400 text-white px-3 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
                  >
                    Add to Cart
                  </button>
                  <button
                    className="bg-gray-200 text-gray-700 px-3 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                    onClick={() => openModal(product)}
                  >
                    View Product
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300 ${
            showModal ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4 relative transform transition-transform duration-300 ${
              showModal ? "scale-100 translate-y-0" : "scale-90 translate-y-4"
            }`}
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-xl"
            >
              ✕
            </button>
            <img
              src={selectedProduct.img}
              alt={selectedProduct.name}
              className="w-full h-64 object-cover rounded-t-xl"
            />
            <div className="p-6 text-left">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedProduct.name}
              </h3>
              <p className="text-gray-600 mb-3">{selectedProduct.description}</p>
              <p className="text-yellow-600 font-bold text-lg mb-4">
                {selectedProduct.price}
              </p>
              <button
                onClick={() => addToCart(selectedProduct)}
                className="bg-yellow-400 text-white px-5 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
              >
                Add to Cart
              </button>
              <button
                onClick={closeModal}
                className="ml-4 bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TrendingProducts;
