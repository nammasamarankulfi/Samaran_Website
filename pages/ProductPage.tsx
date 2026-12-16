"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image, { StaticImageData } from "next/image";

import { products } from "@/data/Products";

export type NutritionItem = {
  label: string;
  value: string;
  percent: number;
};

type Quantity = {
  quantity: string;
  price: string;
  tag?: string;
};

export type Product = {
  id: number;
  category: string;
  name: string;
  tamilSubtitle: string;
  tagline: string;
  badge: string;
  theme: {
    pillBg: string;
    pillText: string;
    pillBorder: string;
    glow: string;

    barColor: string;
  };
  image: StaticImageData;
  description: string;
  pairingTips: string[];
  highlights: { icon: string; text: string }[];
  defaultUnit: string;
  unitShort: string;
  newLaunch?: boolean;
  stepSize: number;
  minQty: number;
  quickQuantities: Quantity[];
  pricePerUnit: number;
  nutrition: NutritionItem[];
};

export type CartItem = {
  productId: number;
  name: string;
  image: string;
  unitShort: string;
  quickQuantities: Quantity[];
  pricePerUnit: number;
  quantity: Quantity;
  count: number;
};

const ProductClient = () => {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  });
  const [selectedQuantities, setSelectedQuantities] = useState<
    Record<number, Quantity>
  >({});
  const [activeTabs, setActiveTabs] = useState<
    Record<number, "details" | "nutrition" | "pairing">
  >({});
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // LOAD & SYNC CART
  const loadCart = () => {
    try {
      const saved = localStorage.getItem("cart");
      setCartItems(saved ? JSON.parse(saved) : []);
    } catch {
      setCartItems([]);
    }
  };

  useEffect(() => {
    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, []);

  const saveCart = (updated: CartItem[]) => {
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const getSelectedQuantity = (product: Product): Quantity => {
    return selectedQuantities[product.id] || product.quickQuantities[1]; // Default to middle "Popular" pack
  };

  const handleQuantitySelect = (productId: number, quantity: Quantity) => {
    setSelectedQuantities((prev) => ({
      ...prev,
      [productId]: quantity,
    }));
  };

  const handleOrderClick = (product: Product, selectedQuantity: Quantity) => {
    try {
      const savedCart = localStorage.getItem("cart");
      const currentCart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

      const newItem: CartItem = {
        productId: product.id,
        name: product.name,
        image: product.image.src,
        unitShort: product.unitShort,
        quickQuantities: product.quickQuantities,
        pricePerUnit: product.pricePerUnit,
        quantity: selectedQuantity,
        count: 1,
      };

      const existingIndex = currentCart.findIndex(
        (item) =>
          item.productId === product.id &&
          item.quantity.quantity === selectedQuantity.quantity,
      );

      let updatedCart: CartItem[];

      if (existingIndex !== -1) {
        updatedCart = currentCart.map((item, index) =>
          index === existingIndex
            ? { ...item, count: (item.count ?? 1) + 1 }
            : item,
        );
      } else {
        updatedCart = [...currentCart, newItem];
      }

      saveCart(updatedCart);

      setToast({
        show: true,
        message: `${product.name} (${selectedQuantity.quantity} ${product.unitShort}) added!`,
      });

      setTimeout(() => {
        setToast({ show: false, message: "" });
      }, 2800);
    } catch (error) {
      console.error("Unable to add product to cart:", error);
    }
  };

  const totalCartItems = cartItems.reduce(
    (sum, item) => sum + (item.count ?? 1),
    0,
  );
  const totalCartAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity.price) * (item.count ?? 1),
    0,
  );

  const categories = ["All", "Honey", "Kulfi", "Paneer"];
  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section className="relative w-full min-h-screen bg-[#FAF7F0] text-slate-900 pt-10 pb-32 px-4 sm:px-6 md:px-10 mt-10 selection:bg-amber-200 selection:text-[#1D3C6A]">
      {/* SUBTLE TEXTURED RADIAL GLOWS */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-32 right-0 w-[600px] h-[600px] rounded-full bg-amber-200/20 blur-[110px]" />
        <div className="absolute bottom-0 -left-32 w-[550px] h-[550px] rounded-full bg-emerald-200/15 blur-[110px]" />
      </div>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="fixed top-6 right-4 sm:right-8 z-[9998] w-[calc(100%-2rem)] sm:w-auto max-w-sm"
          >
            <div className="flex items-center justify-between gap-3 bg-[#13294B] text-white shadow-[0_24px_60px_rgba(19,41,75,0.35)] rounded-2xl px-4 py-3.5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-400 text-[#13294B] flex items-center justify-center shrink-0 font-black">
                  ✓
                </div>
                <div>
                  <p className="font-bold text-xs uppercase tracking-wider text-amber-300">
                    Added to Cart
                  </p>
                  <p className="text-xs text-white/90 mt-0.5">
                    {toast.message}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BENTO HERO SECTION */}
      <div className="mx-auto mt-10">
        <div className="grid lg:grid-cols-12 gap-5">
          {/* MAIN BANNER (8 COLS) */}
          <motion.div
            className="lg:col-span-9 h-[200px] sm:h-[400px] lg:h-[460px] relative rounded-[2.25rem] overflow-hidden shadow-[0_25px_70px_rgba(29,60,106,0.14)] ring-1 ring-[#1D3C6A]/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <Image
              src="/banner/samaran_banner.webp"
              alt="Samaran Products"
              title="Samaran Products"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 850px"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
          </motion.div>

          {/* RIGHT SPOTLIGHT BENTO CARD (4 COLS) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-3 rounded-[2.25rem] bg-[#106244] text-white p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_25px_70px_rgba(29,60,106,0.18)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
            {/* <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-amber-400/15 blur-2xl" />
            <div className="absolute -left-12 -bottom-12 w-44 h-44 rounded-full bg-sky-400/15 blur-2xl" /> */}

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                ★ The Samaran Promise
              </div>

              <h2
                className="text-2xl sm:text-3xl mt-4 leading-snug text-white"
                style={{ fontFamily: "Berkshire Swash" }}
              >
                Farm-to-Home Purity Guarantee
              </h2>

              <ul className="mt-5 space-y-3 text-xs sm:text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-300 font-bold">✦</span>
                  <span>
                    <strong className="text-white">Zero Adulteration:</strong>{" "}
                    100% raw honey & pure cow milk dairy.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-300 font-bold">✦</span>
                  <span>
                    <strong className="text-white">Small-Batch Crafted:</strong>{" "}
                    Prepared fresh daily for peak nutrition.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-300 font-bold">✦</span>
                  <span>
                    <strong className="text-white">Flexible Packs:</strong>{" "}
                    Choose preset packs or custom weights.
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative z-10 mt-6 pt-5 border-t border-white/15 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Your Basket
                </p>
                <p className="text-lg font-bold text-amber-300">
                  {totalCartItems} {totalCartItems === 1 ? "Item" : "Items"} • ₹
                  {totalCartAmount}
                </p>
              </div>
              <button
                type="button"
                onClick={() => router.push("/cart")}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1D3C6A] text-xs font-extrabold transition cursor-pointer"
              >
                Open Cart →
              </button>
            </div>
          </motion.div>
        </div>

        {/* FILTER & CATALOG HEADER */}
        <div className="flex items-end justify-between flex-wrap gap-4 mt-14 mb-9">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800/80">
              Handpicked Collection
            </span>
            <h1
              className="text-3xl sm:text-4xl text-[#1D3C6A] mt-1"
              style={{ fontFamily: "Berkshire Swash" }}
            >
             Explore Samaran Products
            </h1>
          </div>

          <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-amber-950/10 shadow-sm overflow-x-auto">
            {categories.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-[#1D3C6A]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeCatalogTab"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#1D3C6A]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* PRODUCT CARDS */}
      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
        {filteredProducts.map((item, index) => {
          const isEven = index % 2 === 0;
          const selectedQuantity = getSelectedQuantity(item);
          const currentTab = activeTabs[item.id] || "details";

          return (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true, amount: 0.15 }}
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center bg-white rounded-3xl lg:rounded-[2.5rem] p-4 sm:p-6 lg:p-11 shadow-[0_20px_60px_rgba(29,60,106,0.06)] hover:shadow-[0_32px_85px_rgba(29,60,106,0.12)] border border-amber-950/[0.07] transition-all duration-500"
            >
              {/* IMAGE COLUMN */}
              {item.newLaunch && (
                <div className="absolute top-0 right-5 z-30 md:w-[145px] w-[90px]">
                  {/* Fixed orange hook */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-300 to-orange-600 shadow-[0_3px_8px_rgba(0,0,0,0.3)] border border-orange-300" />
                  </div>

                  {/* Swinging hanger */}
                  <motion.div
                    className="origin-top"
                    style={{ transformOrigin: "50% 0%" }}
                    animate={{
                      rotate: [-9, 9, -7, 7, -3, 3, 0],
                    }}
                    transition={{
                      duration: 4,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatDelay: 0.15,
                    }}
                  >
                    {/* Hanging strings */}
                    <svg
                      viewBox="0 0 145 65"
                      className="w-full md:h-[65px] h-[40px]  overflow-visible"
                    >
                      <line
                        x1="72.5"
                        y1="0"
                        x2="17"
                        y2="63"
                        stroke="#fff9e9"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="72.5"
                        y1="0"
                        x2="128"
                        y2="63"
                        stroke="#fff9e9"
                        strokeWidth="2.5"
                      />
                    </svg>

                    {/* Hanging board */}
                    <div
                      className="
        relative -mt-[2px]
        bg-gradient-to-br from-[#fffdf5] via-[#f5eddb] to-[#e8dcc5]
        border-[3px] border-white
        px-3 py-3
        text-center
        h-22
        md:h-auto
        shadow-[0_10px_25px_rgba(0,0,0,0.3)]
        ring-1 ring-black/10
      "
                    >
                      {/* Inner border */}
                      <div className="absolute inset-[4px] border border-[#d8c9aa]/70 pointer-events-none" />

                      <div className="relative z-10">
                        <p className="text-[8px] font-black md:tracking-[2px] text-orange-600">
                          ✦ JUST ARRIVED ✦
                        </p>

                        <h3
                          className="md:text-xl text-sm font-black leading-none tracking-tight text-black mt-2"
                          style={{ fontFamily: "var(--font-oswald)" }}
                        >
                          NEW
                        </h3>

                        <div className="h-[3px] w-[85%] mx-auto my-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent hidden md:block" />

                        <h4
                          className="md:text-2xl text-sm  font-black leading-none tracking-wide text-[#1D3C6A]"
                          style={{ fontFamily: "var(--font-oswald)" }}
                        >
                          LAUNCH
                        </h4>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
              <div
                className={`lg:col-span-6 flex justify-center ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="relative w-full max-w-[560px]">
                  <div
                    className={`absolute -inset-2 lg:-inset-4 rounded-[2.25rem] bg-gradient-to-tr ${item.theme.glow} blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] bg-[#FAF6EE] p-2 sm:p-3 ring-1 ring-amber-950/10 shadow-md">
                    {/* <div className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] bg-[#FAF6EE] p-2 sm:p-3"> */}
                    <div className="relative overflow-hidden rounded-[1.5rem]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        title={item.name}
                        width={560}
                        height={420}
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="w-full aspect-[16/11] object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* TOP BADGE */}
                      <div className="absolute top-4 left-4 hidden md:block">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md bg-white/95 border shadow-sm ${item.theme.pillText} ${item.theme.pillBorder}`}
                        >
                          <span className="w-1.5  h-1.5 rounded-full bg-current" />
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    {/* BOTTOM META STRIP */}

                    <span className="font-semibold px-4 text-slate-600 text-xs">
                      {item.tagline}
                    </span>
                  </div>
                </div>
              </div>

              {/* CONTENT COLUMN */}
              <div
                className={`lg:col-span-6 flex flex-col items-start ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p
                  className="text-xs font-bold text-amber-800/85 tracking-wide mb-1"
                  lang="ta"
                >
                  {item.tamilSubtitle}
                </p>
                <h3
                  className="text-3xl sm:text-4xl lg:text-[2.85rem] text-[#1D3C6A] leading-tight"
                  style={{ fontFamily: "Berkshire Swash" }}
                >
                  {item.name}
                </h3>

                {/* 3-TAB SWITCHER */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mt-5 border-b border-slate-100 w-full pb-2.5 overflow-x-auto">
                  {[
                    { id: "details", label: "Overview" },
                    { id: "nutrition", label: "Nutrition (100g)" },
                    { id: "pairing", label: "How to Enjoy" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setActiveTabs((prev) => ({
                          ...prev,
                          [item.id]: tab.id as
                            | "details"
                            | "nutrition"
                            | "pairing",
                        }))
                      }
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        currentTab === tab.id
                          ? "bg-[#1D3C6A] text-white shadow-sm"
                          : "text-slate-500 hover:text-[#1D3C6A] hover:bg-slate-100"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB PANEL */}
                <div className="w-full min-h-[150px] mt-4">
                  {currentTab === "details" && (
                    <div>
                      <p
                        className="text-slate-600 text-sm  sm:text-base leading-relaxed"
                        style={{ fontFamily: "Catamaran" }}
                        lang="ta"
                      >
                        {item.description}
                      </p>

                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mt-4">
                        {item.highlights.map((hl, i) => (
                          <div
                            key={i}
                            className="flex flex-col sm:flex-row items-center gap-1.5 text-center sm:text-left px-3 py-2.5 rounded-xl bg-[#FAF6EE] border border-amber-900/10"
                          >
                            <span className="text-sm">{hl.icon}</span>
                            <span className="text-[11px] font-bold  font-catamaran  text-[#1D3C6A] leading-tight">
                              {hl.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentTab === "nutrition" && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                      {item.nutrition.map((nutri, i) => (
                        <div
                          key={i}
                          className="rounded-2xl bg-[#FAF6EE] border border-amber-900/10 p-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase">
                              {nutri.label}
                            </span>
                            <span className="text-xs font-extrabold text-[#1D3C6A]">
                              {nutri.value}
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-amber-950/10 rounded-full mt-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${item.theme.barColor}`}
                              style={{ width: `${nutri.percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {currentTab === "pairing" && (
                    <ul className="space-y-2.5 pt-1">
                      {item.pairingTips.map((tip, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-[#FAF6EE] border border-amber-900/10 px-3.5 py-2.5 rounded-xl"
                        >
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* PACK SELECTOR + STEPPER */}
                <div className="w-full mt-5 pt-5 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1D3C6A]">
                      Select Pack Size
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
                    {item.quickQuantities.map((quantity, i) => {
                      const isSelected =
                        selectedQuantity.quantity === quantity.quantity;

                      return (
                        <button
                          type="button"
                          key={i}
                          onClick={() =>
                            handleQuantitySelect(item.id, quantity)
                          }
                          className={`relative rounded-xl sm:rounded-2xl border px-1.5 sm:px-3 py-3 sm:py-3.5 text-center transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? `bg-[#1D3C6A] border-[#1D3C6A] text-white -translate-y-0.5`
                              : "bg-[#FAF6EE]/80 border-amber-900/10 text-[#1D3C6A] hover:bg-amber-50/80 hover:border-amber-300"
                          }`}
                        >
                          {quantity.tag && (
                            <span
                              className={`block text-[11px] font-semibold uppercase tracking-wider mb-0.5 ${
                                isSelected ? "text-amber-300" : "text-amber-700"
                              }`}
                            >
                              {quantity.tag}
                            </span>
                          )}
                          <p className="text-base sm:text-lg font-extrabold">
                            ₹{quantity.price}
                          </p>
                          <p
                            className={`text-xs font-semibold mt-0.5 ${
                              isSelected ? "text-white/85" : "text-slate-500"
                            }`}
                          >
                            {quantity.quantity} {item.unitShort}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* PRIMARY CTA */}
                <button
                  type="button"
                  onClick={() => handleOrderClick(item, selectedQuantity)}
                  className="mt-6 w-full inline-flex items-center justify-between bg-[#2f8240] hover:bg-[#2f8240] active:scale-[0.99] text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-[#1D3C6A]/20 transition-all duration-200 cursor-pointer"
                >
                  <span className="flex items-center gap-2 text-sm sm:text-base">
                    <span>Add to Cart</span>
                    <span className="text-xs font-medium text-white/75">
                      • {selectedQuantity.quantity} {item.unitShort}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 bg-white text-[#1D3C6A] px-3.5 py-1 rounded-xl text-sm font-black">
                    ₹{selectedQuantity.price} →
                  </span>
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default ProductClient;
