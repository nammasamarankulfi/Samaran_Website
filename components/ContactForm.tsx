"use client";

import React, { useState } from "react";
import { motion } from "motion/react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const validateForm = () => {
    const newErrors = { name: "", phone: "", email: "", message: "" };
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    } else if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
      isValid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Phone number must be 10 digits";
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    if (!message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    } else if (message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setResult("");

    const formData = new FormData();
    const WEBFROM_KEY = process.env.NEXT_PUBLIC_WEBFROM_ACCESS_KEY;

    if (!WEBFROM_KEY) {
      throw new Error("Web3Forms KEY is missing");
    }
    formData.append("access_key", WEBFROM_KEY);
    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("message", message);

    try {
      const WEBFROM_URL = process.env.NEXT_PUBLIC_WEBFROM_URL;

      if (!WEBFROM_URL) {
        throw new Error("Web3Forms URL is missing");
      }

      const res = await fetch(WEBFROM_URL, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setResult("✅ Message sent successfully!");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
        setErrors({ name: "", phone: "", email: "", message: "" });
        setTimeout(() => setResult(""), 5000);
      } else {
        setResult("❌ Something went wrong!");
      }
    } catch {
      setResult("❌ Error sending message!");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-white text-gray-800 border-b border-gray-300 focus:border-green-600 outline-none px-3 py-2.5 rounded-t-sm transition-colors font-[inherit]";
  const labelClass = "block text-sm text-white/80 mb-1 text-left";
  const errorClass = "text-red-500 text-xs mt-1 text-left";

  return (
    <motion.form
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-black/70 p-6 rounded-lg shadow-2xl shadow-green-900/40"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      {/* Name */}
      <div>
        <label className={labelClass}>Enter Your Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className={inputClass}
        />
        {errors.name && <p className={errorClass}>{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className={labelClass}>Enter Your Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (v.length <= 10) setPhone(v);
          }}
          placeholder="10-digit mobile"
          inputMode="numeric"
          maxLength={10}
          className={inputClass}
        />
        {errors.phone && <p className={errorClass}>{errors.phone}</p>}
      </div>

      {/* Email */}
      <div>
        <label className={labelClass}>Enter Your Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>

      {/* Message */}
      <div>
        <label className={labelClass}>Type Your Message here</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your message..."
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className={errorClass}>{errors.message}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 hover:bg-[#006400] active:bg-[#004d00] disabled:bg-gray-500 text-white py-3 rounded font-semibold transition-colors cursor-pointer"
      >
        {loading ? "Sending..." : "Submit"}
      </button>

      {result && (
        <p className="text-white text-center mt-3 font-semibold">{result}</p>
      )}
    </motion.form>
  );
};

export default ContactForm;
