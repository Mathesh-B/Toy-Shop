import React, { useState, useEffect, useRef } from "react";

const slides = [
  {
    id: 1,
    title: "Discover the Joy of Toys!",
    subtitle: "Brighten your child’s day with our new arrivals!",
    img: "https://images.unsplash.com/photo-1596464716121-9f23fd762bfe?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    title: "Educational Toys for Smart Kids",
    subtitle: "Learning made fun with creative play.",
    img: "https://images.unsplash.com/photo-1601758125946-6ec2ef64a7e7?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Teddy Love Collection 🧸",
    subtitle: "Soft, cuddly, and ready for hugs!",
    img: "https://images.unsplash.com/photo-1581578017424-cc4ff634909a?auto=format&fit=crop&w=1600&q=80",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const length = slides.length;

  // useRef to hold the interval id and current index for stable autoplay
  const intervalRef = useRef(null);
  const currentRef = useRef(current);
  currentRef.current = current;

  // Auto-slide every 4 seconds (set once)
  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startAutoPlay = () => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 4000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const nextSlide = () => {
    stopAutoPlay();        // stop (and restart) autoplay so manual action feels responsive
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    startAutoPlay();
  };

  const prevSlide = () => {
    stopAutoPlay();
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
    startAutoPlay();
  };

  return (
    <div className="relative w-full h-[70vh] overflow-hidden mt-16">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
          aria-hidden={index === current ? "false" : "true"}
        >
          <img
            src={slide.img}
            alt={slide.title}
            className="w-full h-full object-cover"
            draggable="false"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white px-4">
            <h2 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
              {slide.title}
            </h2>
            <p className="mt-3 text-lg md:text-xl">{slide.subtitle}</p>
            <button className="mt-5 bg-yellow-400 text-white font-semibold px-5 py-2 rounded-md shadow hover:bg-yellow-500 transition">
              Shop Now
            </button>
          </div>
        </div>
      ))}

      {/* Manual Navigation (z-20 so it's above slides) */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white/80 text-gray-800 rounded-full p-3 hover:bg-white shadow z-20 focus:outline-none"
        aria-label="Previous Slide"
      >
        ❮
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white/80 text-gray-800 rounded-full p-3 hover:bg-white shadow z-20 focus:outline-none"
        aria-label="Next Slide"
      >
        ❯
      </button>

      {/* Slide Indicators (z-20) */}
      <div className="absolute bottom-5 w-full flex justify-center space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => {
              stopAutoPlay();
              setCurrent(index);
              startAutoPlay();
            }}
            className={`w-3 h-3 rounded-full focus:outline-none ${
              current === index ? "bg-yellow-400" : "bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
