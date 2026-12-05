
"use client";

import React, { useState } from "react";
import {
  User,
  Phone,
  Mail,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const validateForm = () => {
    const newErrors = {
      name: "",
      phone: "",
      email: "",
      message: "",
    };

    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "Please enter your name";
      isValid = false;
    } else if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
      isValid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = "Please enter your phone number";
      isValid = false;
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit number";
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    if (!message.trim()) {
      newErrors.message = "Please enter your message";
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

    try {
      const formData = new FormData();

      const WEBFORM_KEY = process.env.NEXT_PUBLIC_WEBFROM_ACCESS_KEY;
      const WEBFORM_URL = process.env.NEXT_PUBLIC_WEBFROM_URL;

      if (!WEBFORM_KEY || !WEBFORM_URL) {
        throw new Error("Web3Forms configuration is missing");
      }

      formData.append("access_key", WEBFORM_KEY);
      formData.append("name", name.trim());
      formData.append("phone", phone);
      formData.append("email", email.trim());
      formData.append("message", message.trim());

      const res = await fetch(WEBFORM_URL, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error("Message sending failed");
      }

      setIsSuccess(true);
      setResult("Your message has been sent successfully!");

      setName("");
      setPhone("");
      setEmail("");
      setMessage("");

      setErrors({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch {
      setIsSuccess(false);
      setResult("Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      label: "Full Name",
      placeholder: "Enter your full name",
      value: name,
      setter: setName,
      icon: User,
      type: "text",
      error: errors.name,
    },
    {
      label: "Phone Number",
      placeholder: "Enter 10-digit mobile number",
      value: phone,
      setter: setPhone,
      icon: Phone,
      type: "tel",
      error: errors.phone,
    },
    {
      label: "Email Address",
      placeholder: "Enter your email address",
      value: email,
      setter: setEmail,
      icon: Mail,
      type: "email",
      error: errors.email,
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-[#f8faf7] py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-green-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
       className="w-full space-y-5 text-left rounded-[24px] border border-green-100 bg-white p-5 shadow-[0_15px_45px_rgba(30,70,40,0.10)] sm:p-7 md:p-8"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      {/* INPUT FIELDS */}
      {fields.map((field) => {
        const Icon = field.icon;

        return (
          <div key={field.label}>
            <label className="mb-2 block text-sm font-semibold text-[#294532]">
              {field.label}
              <span className="ml-1 text-red-500">*</span>
            </label>

            <div className="relative">
              <Icon
                size={18}
                className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                  field.error ? "text-red-400" : "text-green-700/60"
                }`}
              />

              <input
                type={field.type}
                value={field.value}
                onChange={(e) => {
                  const value =
                    field.type === "tel"
                      ? e.target.value.replace(/\D/g, "").slice(0, 10)
                      : e.target.value;

                  field.setter(value);
                  setErrors((prev) => ({
                    ...prev,
                    [field.label === "Full Name"
                      ? "name"
                      : field.label === "Phone Number"
                        ? "phone"
                        : "email"]: "",
                  }));
                }}
                placeholder={field.placeholder}
                inputMode={field.type === "tel" ? "numeric" : undefined}
                autoComplete={
                  field.type === "tel"
                    ? "tel"
                    : field.type === "email"
                      ? "email"
                      : "name"
                }
                className={`${inputClass} ${
                  field.error ? "border-red-400 focus:border-red-500" : ""
                }`}
              />
            </div>

            {field.error && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle size={13} />
                {field.error}
              </p>
            )}
          </div>
        );
      })}

      {/* MESSAGE */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-[#294532]">
          Your Message
          <span className="ml-1 text-red-500">*</span>
        </label>

        <div className="relative">
          <MessageSquare
            size={18}
            className="absolute left-4 top-4 text-green-700/60"
          />

          <textarea
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setErrors((prev) => ({ ...prev, message: "" }));
            }}
            placeholder="Tell us about your enquiry, product requirements or business opportunity..."
            className={`${inputClass} min-h-[125px] resize-none py-3.5 ${
              errors.message ? "border-red-400" : ""
            }`}
          />
        </div>

        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle size={13} />
            {errors.message}
          </p>
        )}
      </div>

      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#276b39] to-[#438e4b] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-green-800/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#1c542c] hover:to-[#34783c] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={19} className="animate-spin" />
            Sending Your Message...
          </>
        ) : (
          <>
            Send Message
            <Send
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </>
        )}
      </button>

      {/* RESULT MESSAGE */}
      {result && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            isSuccess
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 size={20} className="shrink-0" />
          ) : (
            <AlertCircle size={20} className="shrink-0" />
          )}

          <p>{result}</p>
        </div>
      )}
    </form>
  );
};

export default ContactForm;
