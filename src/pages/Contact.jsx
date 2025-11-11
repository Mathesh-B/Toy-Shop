import React, { useEffect } from "react";

const Contact = () => {
    useEffect(() => {
        const elements = document.querySelectorAll(".fade-in-section");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add("is-visible");
                });
            },
            { threshold: 0.2 }
        );
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);


    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent! (demo only)");
    };

    return (
        <section className="bg-gradient-to-b from-yellow-50 to-white min-h-screen">
            {/* Hero Banner */}
            <div className="relative w-full h-[300px] md:h-[380px] overflow-hidden fade-in-section">
                <img
                    src="https://images.unsplash.com/photo-1522202222206-68e93788bb04?auto=format&fit=crop&w=1600&q=80"
                    alt="Contact JoyToy"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-wide">
                        Get in <span className="text-yellow-400">Touch</span>
                    </h1>
                    <p className="text-lg md:text-xl font-light max-w-2xl mx-auto">
                        We’d love to hear from you — whether it’s feedback, ideas, or just to say hi!
                    </p>
                </div>
            </div>

            {/* Contact Form */}
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-2 gap-10 fade-in-section">
                {/* Info */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-yellow-800 mb-6">Contact Information</h2>
                    <p className="text-yellow-700 mb-6">
                        Have a question about our toys or your order? Our friendly support team is always happy to help.
                    </p>

                    <div className="space-y-4 text-yellow-700">
                        <p><i className="fas fa-map-marker-alt text-yellow-600 mr-2"></i> 123 Joy Street, Toyland, India</p>
                        <p><i className="fas fa-envelope text-yellow-600 mr-2"></i> joytoycontact@gmail.com</p>
                        <p><i className="fas fa-phone-alt text-yellow-600 mr-2"></i> +91 98765 43210</p>
                    </div>

                    <div className="mt-6 flex space-x-4">
                        <a href="#" className="text-yellow-600 hover:text-yellow-800 text-2xl"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="text-yellow-600 hover:text-yellow-800 text-2xl"><i className="fab fa-instagram"></i></a>
                        <a href="#" className="text-yellow-600 hover:text-yellow-800 text-2xl"><i className="fab fa-twitter"></i></a>
                    </div>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}  // ✅ Add this line
                    className="bg-white p-8 rounded-2xl shadow-md fade-in-section"
                >
                    <h3 className="text-2xl font-semibold text-yellow-800 mb-6">Send Us a Message</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-yellow-700 font-medium mb-2">Name</label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full border border-yellow-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>
                        <div>
                            <label className="block text-yellow-700 font-medium mb-2">Email</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full border border-yellow-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>
                        <div>
                            <label className="block text-yellow-700 font-medium mb-2">Message</label>
                            <textarea
                                rows="5"
                                placeholder="Write your message here..."
                                className="w-full border border-yellow-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            ></textarea>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="mt-6 bg-yellow-500 text-white font-semibold px-6 py-2 rounded-full hover:bg-yellow-600 transition"
                    >
                        Send Message
                    </button>
                </form>

            </div>

            {/* Map or Decorative Section */}
            <div className="bg-yellow-100 py-12 text-center fade-in-section">
                <h3 className="text-xl font-semibold text-yellow-800 mb-2">
                    Visit Our Store
                </h3>
                <p className="text-yellow-700 mb-6">Come see our toys in person and relive your childhood joy!</p>
                <iframe
                    title="Toyshop Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.090601266219!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167b1234567%3A0x1234567890abcdef!2sToy%20Store!5e0!3m2!1sen!2sin!4v1691940000000!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    allowFullScreen=""
                    loading="lazy"
                    className="rounded-xl border-none shadow-md"
                ></iframe>
            </div>
        </section>
    );
};

export default Contact;
