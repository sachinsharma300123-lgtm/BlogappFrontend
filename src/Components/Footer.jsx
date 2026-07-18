import React from 'react'

export const Footer = () => {
  return (
    <>
      <footer className="bg-gradient-to-b from-[#0b0f19] to-[#05070d] text-white px-6 md:px-16 py-16">

      {/* Newsletter */}
      <div className="text-center mb-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          📩 Stay Updated
        </h2>
        <p className="text-gray-400 mb-6">
          Get the latest articles and insights delivered straight to your inbox.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
          <input
            type="email"
            placeholder="Enter your email address"
            className="bg-[#1a1f2b] text-white px-4 py-3 rounded-lg w-64 outline-none"
          />
          <button className="bg-white text-black px-5 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Subscribe
          </button>
        </div>

        <p className="text-gray-500 text-sm mt-3">
          No spam, unsubscribe at any time
        </p>
      </div>

      {/* Footer Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-3">BlogSpace</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            A platform where passionate writers share insights, tutorials, and
            stories that inspire.
          </p>

          <div className="flex gap-2 mt-4">
            {["F", "T", "I", "L"].map((item, i) => (
              <div
                key={i}
                className="w-8 h-8 flex items-center justify-center bg-[#1a1f2b] rounded-md hover:bg-white hover:text-black cursor-pointer transition"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              "Home",
              "Categories",
              "Latest Posts",
              "Popular",
              "Write for Us",
              "About Us",
            ].map((link, i) => (
              <li key={i} className="hover:text-white cursor-pointer">
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Popular Categories</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              "Technology",
              "Design",
              "Development",
              "Business",
              "Lifestyle",
              "Photography",
            ].map((cat, i) => (
              <li key={i} className="hover:text-white cursor-pointer">
                {cat}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
          <p className="text-gray-400 text-sm">Email: hello@blogspace.com</p>
          <p className="text-gray-400 text-sm mt-2">
            Phone: +1 (234) 567-890
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Address: 123 Blog Street, Content City
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">

        <div>© 2024 BlogSpace. Made with ❤️</div>

        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
          <span className="hover:text-white cursor-pointer">Cookie Policy</span>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-[#1a1f2b] px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
        >
          ↑ Back to Top
        </button>
      </div>
    </footer>
    </>
  )
}