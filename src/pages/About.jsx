import React, { useEffect } from "react";

const About = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-gradient-to-b from-yellow-50 to-white min-h-screen">
      {/* Hero Banner */}
      <div className="relative w-full h-[320px] md:h-[420px] overflow-hidden fade-in-section">
        <img
          src="https://images.unsplash.com/photo-1606265686999-90e96f50b9be?auto=format&fit=crop&w=1600&q=80"
          alt="Kids playing with toys"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-wide">
            About <span className="text-yellow-400">JoyToy</span>
          </h1>
          <p className="text-lg md:text-xl font-light max-w-2xl mx-auto">
            Where imagination comes to life — spreading joy, one toy at a time.
          </p>
        </div>
      </div>

      {/* Intro */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 text-center fade-in-section">
        <p className="text-yellow-800 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
          <span className="font-bold text-yellow-900">JoyToy</span> is a world of
          happiness and creativity. From colorful building blocks to exciting RC
          cars, we bring together toys that spark curiosity and help children
          learn through play.
        </p>
      </div>

      {/* Mission / Vision / Values */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-10 mb-20 fade-in-section">
        {[
          {
            title: "🎯 Mission",
            desc: "To inspire creativity and happiness in every child by offering quality, safe, and imaginative toys that make playtime magical.",
          },
          {
            title: "🌈 Vision",
            desc: "To be the most loved toy brand that turns every playtime into a moment of learning, laughter, and bonding.",
          },
          {
            title: "💛 Values",
            desc: "Safety, Imagination, Sustainability, and Joy in every box!",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-2xl font-bold text-yellow-700 mb-4">
              {item.title}
            </h3>
            <p className="text-yellow-700 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div className="bg-yellow-100 py-16 fade-in-section">
        <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-bold text-yellow-800 mb-10">
            Why Choose JoyToy?
          </h2>
          <div className="grid md:grid-cols-4 gap-10">
            {[
              ["🧸", "Premium Quality", "We source only the best materials for safe and lasting toys."],
              ["🚚", "Fast Delivery", "Get your toys delivered quickly — because excitement can’t wait!"],
              ["💬", "Friendly Support", "Our customer team is always ready to help with a smile."],
              ["🌍", "Eco-Friendly", "We use sustainable packaging to keep the planet happy too!"],
            ].map(([icon, title, desc], idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="text-4xl mb-4">{icon}</div>
                <h4 className="font-semibold text-yellow-800 mb-2">{title}</h4>
                <p className="text-yellow-700 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 text-center fade-in-section">
        <h2 className="text-3xl font-bold text-yellow-800 mb-10">
          Meet Our JoyMakers
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              name: "Emma Johnson",
              role: "Founder & Designer",
              img: "https://randomuser.me/api/portraits/women/68.jpg",
            },
            {
              name: "Liam Brown",
              role: "Marketing Lead",
              img: "https://randomuser.me/api/portraits/men/52.jpg",
            },
            {
              name: "Ava Smith",
              role: "Product Manager",
              img: "https://randomuser.me/api/portraits/women/65.jpg",
            },
            {
              name: "Noah Davis",
              role: "Customer Support",
              img: "https://randomuser.me/api/portraits/men/45.jpg",
            },
          ].map((member) => (
            <div
              key={member.name}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4 border-yellow-200"
              />
              <h4 className="font-semibold text-yellow-800">{member.name}</h4>
              <p className="text-yellow-700 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-yellow-50 py-16 fade-in-section">
        <h2 className="text-3xl font-bold text-yellow-800 mb-4">
          Let’s Keep the Fun Rolling!
        </h2>
        <p className="text-yellow-700 max-w-xl mx-auto mb-6">
          Explore our exciting range of toys and find something special for every
          child — or the child in you!
        </p>
        <a
          href="/products"
          className="bg-yellow-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-yellow-600 transition"
        >
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default About;
