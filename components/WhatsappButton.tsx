"use client";
import React from "react";
import whatsapp from "../public/whatsappLogo.webp";
import Image from "next/image";

const WhatsappButton = ({
  phone = "919629340194",
  message = "சமரன் நிறுவனத்தின் தயாரிப்புகள் குறித்து மேலும் விவரங்கள் மற்றும் விலைப்பட்டியலை அறிந்துகொள்ள விரும்புகிறேன் .",
  position = "bottom-right",
}: {
  phone?: string;
  message?: string;
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
}) => {
  const encodedMessage = encodeURIComponent(message);
  const link = `https://wa.me/${phone}?text=${encodedMessage}`;

  const positionClass: Record<string, string> = {
    "bottom-right": "bottom-8 right-5",
    "bottom-left": "bottom-5 left-5",
    "top-right": "top-5 right-5",
    "top-left": "top-5 left-5",
  };

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed ${positionClass[position]} z-50 animate-bounce`}
    >
      {/* Glow Background */}
      <div className="absolute inset-0 rounded-full blur-xl bg-[#25D366] opacity-60 animate-pulse" />

      {/* Actual Button */}
      <div className="relative bg-white rounded-full w-14 h-14 flex justify-center items-center hover:scale-110 transition-transform duration-300">
        <div className="flex md:h-12 md:w-12 h-11 w-11 items-center justify-center rounded-full bg-[#25D366]">
          <Image
            src={whatsapp}
            alt="WhatsApp Logo"
            title="Whatsapp Logo"
            className="h-10 w-10"
            width={30}
            height={30}
            loading="eager"
          />
        </div>
      </div>
    </a>
  );
};

export default WhatsappButton;
