import React from "react";

const toyCategories = [
  {
    id: 1,
    title: "RC Toys",
    img: "https://images.unsplash.com/photo-1606813909025-7b0c3b7a38d2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 2,
    title: "Collectables",
    img: "https://images.unsplash.com/photo-1571348500628-8efc2202dfe5?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 3,
    title: "Hot Wheels",
    img: "https://images.unsplash.com/photo-1606811841689-56db6f11f4c4?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 4,
    title: "LEGO",
    img: "https://images.unsplash.com/photo-1616628188506-199c4d0e1f5c?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 5,
    title: "Plush Toys",
    img: "https://images.unsplash.com/photo-1603351154351-5e2d8d3be6a0?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 6,
    title: "Educational",
    img: "https://images.unsplash.com/photo-1601758125946-6ec2ef64a7e7?auto=format&fit=crop&w=200&q=80",
  },
];

const ToyCategories = () => {
  return (
    <section className="py-12 bg-white" id="toy-categories">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl py-5 font-bold text-gray-800 mb-6">
          Explore by Category
        </h2>

        {/* Circle Category Row */}
        <div className="flex flex-wrap justify-center gap-8 overflow-x-auto scrollbar-hide">
          {toyCategories.map((toy) => (
            <div
              key={toy.id}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden shadow-md border-4 border-yellow-400 transition-transform duration-300 group-hover:scale-110">
                <img
                  src={toy.img}
                  alt={toy.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-gray-700 font-medium group-hover:text-yellow-500">
                {toy.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToyCategories;
