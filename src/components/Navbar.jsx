import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6 pt-4">
        <div
          className="
            flex items-center justify-between
            rounded-full px-6 py-3
            bg-white/80
            backdrop-blur-xl
            border border-black/10
            shadow-lg
          "
        >
          {/* NAME */}
          <a
            href="#home"
            className="font-semibold text-gray-900"
          >
            Sakshi Ghanekar
          </a>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* LINKS */}
            <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="
                      relative transition hover:text-black
                      after:absolute after:-bottom-1 after:left-0
                      after:h-[2px] after:w-0 after:bg-indigo-500
                      hover:after:w-full after:transition-all
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* RESUME */}
            <a
              href="/SakshiGhanekar-Resume-7.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
                hidden md:inline-block
                px-5 py-2 rounded-full
                bg-gradient-to-r from-indigo-500 to-purple-500
                text-white font-semibold text-sm
              "
            >
              Download Resume
            </a>

            {/* MOBILE MENU */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-2xl text-gray-800"
            >
              ☰
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div
            className="
              mt-3 rounded-2xl px-6 py-4
              bg-white
              border border-gray-200
              shadow-lg md:hidden
            "
          >
            <ul className="space-y-4 text-gray-700 font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block hover:text-black transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <a
                href="/SakshiGhanekar-Resume-7.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  block text-center mt-4
                  px-5 py-2 rounded-full
                  bg-gradient-to-r from-indigo-500 to-purple-500
                  text-white font-semibold text-sm
                "
              >
                Download Resume
              </a>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
