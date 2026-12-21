
import { useState } from "react";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiLogIn,
  FiArrowUpRight,
} from "react-icons/fi";
import "../assets/Navbar.css";

const links = ["home", "about", "projects", "contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogin = () => {
    closeMenu();
    navigate("/admin/login");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 md:px-6 pt-3">
      <nav className="navbar-glass max-w-7xl mx-auto px-5 md:px-8 py-4 rounded-2xl">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link
            to="home"
            smooth
            duration={600}
            className="cursor-pointer group"
            onClick={closeMenu}
          >
            <h1 className="text-lg md:text-xl tracking-[2px] font-bold text-[#F5F5F0] animate-pulse">
              MANJITHA
              <span className="text-[#C6A96B]">.dev</span>
            </h1>

            <p className="text-[9px] tracking-[4px] text-[#A4AEA8] uppercase mt-1">
              Developer Portfolio
            </p>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-11">
            {links.map((link) => (
              <li key={link}>
                <Link
                  to={link}
                  spy={true}
                  smooth={true}
                  duration={600}
                  offset={-85}
                  activeClass="nav-active"
                  className="nav-link text-sm tracking-[1.5px] font-medium uppercase cursor-pointer"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>

          {/* Admin Login - Desktop */}
          <div className="hidden md:flex">
            <button
              onClick={handleLogin}
              className="login-button group flex items-center gap-2 px-4 py-2.5 rounded-xl"
              title="Admin Login"
            >
              <FiLogIn className="text-lg animate-pulse" />

              <span className="text-xs font-semibold tracking-wider">
                ADMIN
              </span>

              <FiArrowUpRight className="text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-button md:hidden p-2 rounded-lg transition-all"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="mobile-menu md:hidden mt-5 pt-5">

            <ul className="flex flex-col gap-2">
              {links.map((link) => (
                <li key={link}>
                  <Link
                    to={link}
                    spy={true}
                    smooth={true}
                    duration={600}
                    offset={-85}
                    activeClass="mobile-active"
                    onClick={closeMenu}
                    className="mobile-nav-link block px-4 py-3 rounded-xl text-sm tracking-[2px] font-semibold uppercase cursor-pointer transition-all duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Admin Login */}
            <button
              onClick={handleLogin}
              className="mobile-login-button mt-4 w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl transition-all"
            >
              <FiLogIn className="text-lg animate-pulse" />

              <span className="text-sm font-semibold tracking-wider">
                ADMIN LOGIN
              </span>

              <FiArrowUpRight />
            </button>

          </div>
        )}

      </nav>
    </header>
  );
}
