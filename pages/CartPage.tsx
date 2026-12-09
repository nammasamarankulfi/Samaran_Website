"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";

type Quantity = {
  quantity: string;
  price: string;
};

type CartItem = {
  productId: number;
  name: string;
  image: string;
  unitShort: string;
  quickQuantities: Quantity[];
  pricePerUnit: number;
  quantity: Quantity;
  count: number;
};

type CustomerDetails = {
  name: string;
  phone: string;
  address: string;
};

const formatPrice = (amount: number) => {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // POPUP MODAL & CUSTOMER DETAILS STATE
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    name: "",
    phone: "",
    address: "",
  });
  const [formError, setFormError] = useState("");

  // LOAD CART
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        const updatedCart: CartItem[] = parsedCart.map((item: any) => {
          const pricePerUnit = item.pricePerUnit;

          // RESTORE QUANTITIES
          const quickQuantities: Quantity[] = Array.isArray(
            item.quickQuantities,
          )
            ? item.quickQuantities.map((qty: any) => {
                if (typeof qty === "object" && qty !== null) {
                  return {
                    quantity: String(qty.quantity),
                    price: String(
                      qty.price ?? Number(qty.quantity) * pricePerUnit,
                    ),
                  };
                }

                return {
                  quantity: String(qty),
                  price: String(Number(qty) * pricePerUnit),
                };
              })
            : [];

          // RESTORE SELECTED QUANTITY
          const savedQuantity =
            typeof item.quantity === "object" && item.quantity !== null
              ? String(item.quantity.quantity)
              : String(item.quantity);

          const selectedQuantity =
            quickQuantities.find((qty) => qty.quantity === savedQuantity) ||
            quickQuantities[0];

          return {
            ...item,
            pricePerUnit,
            quickQuantities,
            quantity: selectedQuantity || {
              quantity: "0",
              price: "0",
            },
            count: Math.max(1, Number(item.count) || 1),
          };
        });

        setCartItems(updatedCart);

        localStorage.setItem("cart", JSON.stringify(updatedCart));
      }
    } catch (error) {
      console.error("Cart loading error:", error);
      setCartItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // SAVE CART
  const saveCart = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // CHANGE PACK SIZE
  const handleQuantityChange = (productId: number, quantityValue: string) => {
    const updatedCart = cartItems.map((item) => {
      if (item.productId !== productId) {
        return item;
      }

      const selectedQuantity = item.quickQuantities.find(
        (qty) => qty.quantity === quantityValue,
      );

      if (!selectedQuantity) {
        return item;
      }

      return {
        ...item,
        quantity: selectedQuantity,
      };
    });

    saveCart(updatedCart);
  };

  // CHANGE NUMBER OF PRODUCTS
  const handleCountChange = (
    productId: number,
    quality: string,
    count: number,
  ) => {
    if (count < 1) return;

    const updatedCart = cartItems.map((item) =>
      item.productId === productId && item.quantity.quantity === quality
        ? { ...item, count }
        : item,
    );

    saveCart(updatedCart);
  };

  // REMOVE PRODUCT
  const handleRemove = (productId: number) => {
    const updatedCart = cartItems.filter(
      (item) => item.productId !== productId,
    );

    saveCart(updatedCart);
  };

  // PRODUCT TOTAL
  const getProductTotal = (item: CartItem) => {
    return Number(item.quantity.price) * item.count;
  };

  // TOTAL PRODUCTS
  const totalProducts = cartItems.reduce(
    (total, item) => total + item.count,
    0,
  );

  // CART TOTAL
  const cartTotal = cartItems.reduce(
    (total, item) => total + getProductTotal(item),
    0,
  );

  // OPEN POPUP MODAL
  const handleOpenCheckoutModal = () => {
    if (cartItems.length === 0) return;
    setFormError("");
    setIsCheckoutModalOpen(true);
  };

  // WHATSAPP CHECKOUT WITH CUSTOMER DETAILS
  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    const trimmedName = customerDetails.name.trim();
    const trimmedPhone = customerDetails.phone.trim();
    const trimmedAddress = customerDetails.address.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress) {
      setFormError(
        "Please fill in your name, contact number, and delivery address.",
      );
      return;
    }

    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid 10-digit contact number.");
      return;
    }

    setFormError("");

    const phoneNumber = "919629340194";

    const itemsList = cartItems
      .map((item, index) => {
        const productTotal = getProductTotal(item);
        return (
          `*${index + 1}. ${item.name}*\n` +
          `   • Pack Size: ${item.quantity.quantity} ${item.unitShort}\n` +
          `   • Quantity: ${item.count} ${item.count > 1 ? "Packs" : "Pack"}\n` +
          `   • Subtotal: ${formatPrice(productTotal)}`
        );
      })
      .join("\n\n");

    const message =
      `🛍️ *NEW ORDER INQUIRY FOR WEBSITE*\n` +
      `*SAMARAN PRODUCTS*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `👤 *CUSTOMER DETAILS:*\n` +
      `• *Name:* ${trimmedName}\n` +
      `• *Contact:* ${trimmedPhone}\n` +
      `• *Address:* ${trimmedAddress}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `📋 *ORDER DETAILS:*\n\n` +
      `${itemsList}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n` +
      `📦 *Total Items:* ${totalProducts} ${totalProducts > 1 ? "Packs" : "Pack"}\n` +
      `💰 *Order Total:* ${formatPrice(cartTotal)}\n` +
      `🚚 *Delivery Charges:* Applicable as per location\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `சமரன் தயாரிப்புகள் குழுவினருக்கு,\n\n` +
      `மேலே குறிப்பிடப்பட்டுள்ள தயாரிப்புகளை ஆர்டர் செய்ய விரும்புகிறேன். தயவுசெய்து தயாரிப்புகளின் இருப்பு நிலை, டெலிவரி கட்டணம் மற்றும் கட்டண விவரங்களை உறுதிப்படுத்தி தெரிவிக்கவும்.`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsCheckoutModalOpen(false);
    setCustomerDetails({
      name: "",
      phone: "",
      address: "",
    });
  };

  // LOADING
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFDF9]">
        <p className="text-[#1D3C6A] font-semibold">Loading your cart...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFDF9] px-4 py-30 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-sm text-emerald-700 font-semibold tracking-wider">
              SAMARAN PRODUCTS
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-[#1D3C6A] mt-2">
              Your Shopping Cart
            </h1>

            <p className="text-slate-500 mt-2">
              {totalProducts} products in your cart
            </p>
          </div>
        </div>

        {/* EMPTY CART */}
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-amber-100 p-10 md:p-16 text-center shadow-sm">
            <div className="text-6xl mb-5">🛒</div>

            <h2 className="text-2xl font-bold text-[#1D3C6A]">
              Your cart is empty!
            </h2>

            <p className="text-slate-500 mt-3">
              You haven't added any products yet.
            </p>

            <Link
              href="/samaran-dairy-products"
              className="inline-block mt-7 bg-emerald-700 text-white px-7 py-3 rounded-xl font-semibold hover:bg-emerald-800 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* CART PRODUCTS */}
            <div className="flex-1 w-full space-y-6">
              {cartItems.map((item) => {
                const productTotal = getProductTotal(item);

                return (
                  <div
                    key={`${item.productId}-${item.quantity.quantity}`}
                    className="bg-white h-fit rounded-3xl p-5 md:p-7 border border-amber-100 shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* IMAGE */}
                      <div className="relative w-full sm:w-36 h-50 sm:h-32 shrink-0 rounded-2xl overflow-hidden bg-[#FAF6EE]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 144px"
                          className="object-cover"
                        />
                      </div>

                      {/* DETAILS */}
                      <div className="flex-1 flex flex-col justify-between gap-5">
                        {/* PRODUCT HEADER */}
                        <div className="flex justify-between items-start gap-3">
                          <div>
                            <h2 className="text-2xl text-[#1D3C6A] font-berkshire">
                              {item.name}
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                              Select your preferred pack size
                            </p>
                          </div>

                          {/* REMOVE */}
                          <button
                            onClick={() => handleRemove(item.productId)}
                            className="text-red-500 text-sm font-semibold hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>

                        {/* PACK SIZE + NUMBER OF PRODUCTS */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                          {/* PACK SIZE */}
                          <div className="flex flex-col gap-2">
                            <label
                              htmlFor={`quantity-${item.productId}`}
                              className="text-sm font-semibold text-slate-700"
                            >
                              Pack Size
                            </label>

                            <select
                              id={`quantity-${item.productId}`}
                              value={item.quantity.quantity}
                              onChange={(e) =>
                                handleQuantityChange(
                                  item.productId,
                                  e.target.value,
                                )
                              }
                              className="w-30 sm:max-w-48 px-4 py-3 rounded-xl border border-slate-200 bg-[#FFFDF9] text-[#1D3C6A] font-semibold outline-none focus:border-emerald-600"
                            >
                              {item.quickQuantities.map((qty) => (
                                <option key={qty.quantity} value={qty.quantity}>
                                  {qty.quantity} {item.unitShort}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* NUMBER OF PRODUCTS */}
                          <div className="flex flex-col gap-2">
                            <p className="text-sm font-semibold text-slate-700">
                              Number of Products
                            </p>

                            <div className="flex items-center gap-3">
                              {/* MINUS */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleCountChange(
                                    item.productId,
                                    item.quantity.quantity,
                                    item.count - 1,
                                  )
                                }
                                disabled={item.count <= 1}
                                aria-label="Decrease product count"
                                className="w-10 h-10 rounded-xl border border-slate-200 text-[#1D3C6A] flex items-center justify-center hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                              >
                                <span className="text-xl">−</span>
                              </button>

                              {/* COUNT */}
                              <span className="text-lg font-bold text-[#1D3C6A] min-w-6 text-center tabular-nums">
                                {item.count}
                              </span>

                              {/* PLUS */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleCountChange(
                                    item.productId,
                                    item.quantity.quantity,
                                    item.count + 1,
                                  )
                                }
                                aria-label="Increase product count"
                                className="w-10 h-10 rounded-xl bg-[#1D3C6A] text-white flex items-center justify-center hover:bg-[#142d50] transition"
                              >
                                <span className="text-xl">+</span>
                              </button>

                              <span className="text-xs text-slate-500">
                                Packs
                              </span>
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-slate-500">
                              Product Total
                            </p>

                            <p className="text-xl font-bold text-emerald-700 mt-1">
                              {formatPrice(productTotal)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PRICE SUMMARY */}
            <div className="w-full lg:w-96 shrink-0 lg:sticky lg:top-28 bg-white rounded-3xl p-6 md:p-8 border border-amber-100 shadow-sm">
              <h2 className="text-xl font-bold text-[#1D3C6A] mb-6">
                Order Summary
              </h2>

              <div className="space-y-4">
                {/* TOTAL PRODUCTS */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Total Products</span>

                  <span className="font-semibold text-[#1D3C6A]">
                    {totalProducts}
                  </span>
                </div>

                {/* SUBTOTAL */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Subtotal</span>

                  <span className="font-semibold text-[#1D3C6A]">
                    {formatPrice(cartTotal)}
                  </span>
                </div>

                {/* DELIVERY */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Delivery Charges</span>

                  <span className="text-sm text-slate-500">Not included</span>
                </div>

                {/* FINAL TOTAL */}
                <div className="border-t border-slate-200 pt-5 flex justify-between items-center">
                  <span className="text-lg font-bold text-[#1D3C6A]">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold text-emerald-700">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>

              {/* PROCEED TO CHECKOUT */}
              <button
                type="button"
                className="w-full mt-7 bg-emerald-700 hover:bg-emerald-800 text-white py-4 rounded-xl font-bold transition cursor-pointer"
                onClick={handleOpenCheckoutModal}
              >
                Proceed to Checkout
              </button>

              <Link
                href="/samaran-dairy-products"
                className="block text-center text-sm text-[#1D3C6A] font-semibold mt-5 hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* CHECKOUT POPUP MODAL */}
      {isCheckoutModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setIsCheckoutModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md rounded-3xl p-6 md:p-8 border border-amber-100 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setIsCheckoutModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold transition"
            >
              ✕
            </button>

            <p className="text-xs text-emerald-700 font-semibold tracking-wider uppercase">
              Samaran Products
            </p>
            <h2 className="text-2xl font-bold text-[#1D3C6A] mt-1 font-berkshire">
              Delivery Details
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter your details to complete your order via WhatsApp.
            </p>

            <form onSubmit={handleWhatsAppCheckout} className="mt-6 space-y-4">
              {/* CUSTOMER NAME */}
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={customerDetails.name}
                  onChange={(e) =>
                    setCustomerDetails({
                      ...customerDetails,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FFFDF9] text-[#1D3C6A] outline-none focus:border-emerald-600 transition"
                />
              </div>

              {/* CONTACT NUMBER */}
              <div>
                <label
                  htmlFor="customer-phone"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={customerDetails.phone}
                  onChange={(e) =>
                    setCustomerDetails({
                      ...customerDetails,
                      phone: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FFFDF9] text-[#1D3C6A] outline-none focus:border-emerald-600 transition"
                />
              </div>

              {/* DELIVERY ADDRESS */}
              <div>
                <label
                  htmlFor="customer-address"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="customer-address"
                  rows={3}
                  placeholder="Door No, Street, Area, City, Pincode"
                  value={customerDetails.address}
                  onChange={(e) =>
                    setCustomerDetails({
                      ...customerDetails,
                      address: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FFFDF9] text-[#1D3C6A] outline-none focus:border-emerald-600 transition resize-none"
                />
              </div>

              {/* ERROR MESSAGE */}
              {formError && (
                <p className="text-sm text-red-600 font-medium bg-red-50 px-3 py-2 rounded-lg">
                  {formError}
                </p>
              )}

              {/* ORDER TOTAL PREVIEW */}
              <div className="bg-[#FFFDF9] border border-amber-100 rounded-xl p-3.5 flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-600">
                  Total Payable ({totalProducts}{" "}
                  {totalProducts > 1 ? "Packs" : "Pack"})
                </span>
                <span className="text-lg font-bold text-emerald-700">
                  {formatPrice(cartTotal)}
                </span>
              </div>

              {/* CHECKOUT SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3.5 rounded-xl font-bold transition cursor-pointer shadow-sm"
              >
                Checkout
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default CartPage;
