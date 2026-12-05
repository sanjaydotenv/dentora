import React, { useState } from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/service" },
    { name: "About", path: "/about" },
    { name: "Doctors", path: "/our-doctor" },
    { name: "Contact", path: "/contact" },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-semibold transition-colors duration-300 ${
      isActive ? "text-success" : "text-primary hover:text-success"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-surface">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-soft-blue text-success">
            <span className="material-symbols-outlined text-2xl">
              dentistry
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-heading text-2xl tracking-tight text-primary">
              DENTORA
            </span>

            <span className="hidden text-[9px] font-medium uppercase tracking-[2px] text-text-secondary sm:block">
              Your Smile, Our Signature
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  {isActive && (
                    <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-secondary" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Appointment Button */}
        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-success hover:text-white sm:inline-flex"
        >
          Book Appointment
          <span className="material-symbols-outlined text-lg">
            arrow_forward
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-soft-blue text-primary transition-colors hover:bg-secondary md:hidden"
        >
          <span className="material-symbols-outlined text-2xl">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-border-subtle bg-surface transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-soft-blue text-success"
                    : "text-primary hover:bg-surface-container"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Appointment Button */}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 font-semibold text-primary transition-colors hover:bg-success hover:text-white"
          >
            Book Appointment
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
