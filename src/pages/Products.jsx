import React, { useState } from "react";

const productsData = [
  { id: 1, name: "Cute Teddy Bear", price: 499, image: "/images/toy1.jpg" },
  { id: 2, name: "Toy Car Set", price: 699, image: "/images/toy2.jpg" },
  { id: 3, name: "Building Blocks", price: 899, image: "/images/toy3.jpg" },
  { id: 4, name: "Doll House", price: 1099, image: "/images/toy4.jpg" },
  { id: 5, name: "Action Figure", price: 799, image: "/images/toy5.jpg" },
  { id: 6, name: "Remote Car", price: 1299, image: "/images/toy6.jpg" },
  { id: 7, name: "Mini Drone", price: 1999, image: "/images/toy7.jpg" },
  { id: 8, name: "Toy Train Set", price: 1099, image: "/images/toy8.jpg" },
  { id: 9, name: "Puzzle Box", price: 499, image: "/images/toy9.jpg" },
  { id: 10, name: "Rubber Duck Set", price: 299, image: "/images/toy10.jpg" },
  { id: 11, name: "Stuffed Elephant", price: 549, image: "/images/toy11.jpg" },
  { id: 12, name: "Lego Classic Pack", price: 1899, image: "/images/toy12.jpg" },
  { id: 13, name: "Toy Helicopter", price: 1499, image: "/images/toy13.jpg" },
  { id: 14, name: "Musical Keyboard Toy", price: 1099, image: "/images/toy14.jpg" },
  { id: 15, name: "RC Monster Truck", price: 2199, image: "/images/toy15.jpg" },
  { id: 16, name: "Toy Kitchen Set", price: 1299, image: "/images/toy16.jpg" },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesPrice = true;
    if (priceFilter === "below500") matchesPrice = product.price < 500;
    else if (priceFilter === "500to1000")
      matchesPrice = product.price >= 500 && product.price <= 1000;
    else if (priceFilter === "1000to2000")
      matchesPrice = product.price > 1000 && product.price <= 2000;
    else if (priceFilter === "above2000") matchesPrice = product.price > 2000;

    return matchesSearch && matchesPrice;
  });

  return (
    <section className="py-20 bg-gradient-to-b from-yellow-50 to-white min-h-screen">
      {/* Add horizontal padding (px-6 for mobile, px-12 for larger) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-yellow-800 text-center mb-12 tracking-wide">
          Our Products
        </h2>

        {/* 🔍 Search + Filter Bar */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-12">
          <input
            type="text"
            placeholder="Search toys..."
            className="w-full md:w-1/3 px-4 py-2 rounded-full border border-yellow-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-yellow-800 placeholder-yellow-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="w-full md:w-1/5 px-4 py-2 rounded-full border border-yellow-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-yellow-800 bg-white"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="below500">Below ₹500</option>
            <option value="500to1000">₹500 – ₹1000</option>
            <option value="1000to2000">₹1000 – ₹2000</option>
            <option value="above2000">Above ₹2000</option>
          </select>
        </div>

        {/* 🧸 Product Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-[1.02] duration-300 border border-yellow-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-t-2xl w-full h-48 object-cover"
                />
                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold text-yellow-800">
                    {item.name}
                  </h3>
                  <p className="text-yellow-600 font-medium mt-1">
                    ₹{item.price}
                  </p>

                  <div className="mt-4 flex justify-center gap-3">
                    <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 py-2 rounded-full transition duration-300">
                      View
                    </button>
                    <button className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold px-4 py-2 rounded-full transition duration-300">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-yellow-800 col-span-full text-lg font-medium">
              No products match your search or filter.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Products;
