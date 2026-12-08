"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, Menu, X, User } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const savedCart = localStorage.getItem("cart");
        const cartItems = savedCart ? JSON.parse(savedCart) : [];
        setCartCount(Array.isArray(cartItems) ? cartItems.length : 0);
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const prevPathRef = React.useRef(pathname);
  if (prevPathRef.current !== pathname) {
    prevPathRef.current = pathname;
    if (menuOpen) setMenuOpen(false);
  }

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/samaran-dairy-products" },
    { name: "Contact Us", path: "/contact" },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <>
      <div className="fixed w-full z-50 top-0 left-0">
        {/* NAVBAR */}
        <nav className="flex justify-between items-center h-20 px-6 md:px-12 transition-all duration-300 bg-green/90 backdrop-blur-3xl shadow-lg">
          {/* LOGO */}
          <a href="https://samaranfoods.com">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <Image
                className="h-12 w-30 rounded-xl cursor-pointer"
                src="/samaranLogo.webp"
                alt="Samaran Logo"
                width={200}
                height={200}
                loading="eager"
              />
            </motion.div>
          </a>

          {/* DESKTOP LINKS */}
          <motion.ul
            className="hidden lg:flex gap-6 items-center bg-white text-black rounded-full px-8 py-4 shadow-lg"
            initial="hidden"
            animate="visible"
          >
            {links.map((link, i) => (
              <motion.li
                key={link.name}
                variants={itemVariants}
                custom={i + 1}
                style={{ fontFamily: "Inter" }}
              >
                <Link
                  href={link.path}
                  aria-current={pathname === link.path ? "page" : undefined}
                  className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 cursor-pointer ${
                    pathname === link.path
                      ? "bg-green-700 text-white shadow-lg"
                      : "hover:bg-green-700 hover:text-white text-black"
                  }`}
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          {/* DESKTOP ICONS */}
          <motion.div
            className="hidden lg:flex gap-4 items-center"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            custom={links.length + 1}
          >
            <Link
              href="/cart"
              className="group p-2 rounded-full relative border border-gray-300 bg-white hover:bg-[#2f8240] transition-colors duration-300"
              aria-label="Shopping Cart"
            >
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1 absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}

              <ShoppingCart className="text-[#2f8240] group-hover:text-white cursor-pointer" />
            </Link>
          </motion.div>

          {/* MOBILE CART + HAMBURGER */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/cart"
              className="p-2 rounded-full relative border border-gray-300 bg-white"
              aria-label="Shopping Cart"
            >
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1 absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
              <ShoppingCart size={20} className="text-[#2f8240]" />
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`text-2xl p-2 ${
                pathname === "/about" ||
                pathname === "/products" ||
                pathname === "/contact" ||
                pathname === "/cart"
                  ? "text-black"
                  : "text-white"
              }`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/30 z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
              />

              <motion.div
                className="fixed top-0 right-0 h-full w-[65%] max-w-sm bg-white z-50 shadow-2xl rounded-l-3xl p-6 flex flex-col"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                }}
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-semibold text-green-800">Menu</h2>

                  <button
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close mobile menu"
                  >
                    <X size={26} />
                  </button>
                </div>

                <ul className="flex flex-col gap-5 text-green-900 font-semibold">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.path}
                        onClick={() => setMenuOpen(false)}
                        aria-current={
                          pathname === link.path ? "page" : undefined
                        }
                        className={`block px-4 py-3 rounded-xl transition ${
                          pathname === link.path
                            ? "bg-green-700 text-white"
                            : "hover:bg-green-100"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navbar;
