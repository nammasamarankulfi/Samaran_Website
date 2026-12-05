

import Link from "next/link";
import Image from "next/image";

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function FooterSection() {
  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { label: "Home", path: "/" },
        { label: "About us", path: "/about" },
        { label: "Products", path: "/products" },
        { label: "Contact us", path: "/contact" },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={18} className="text-[#f9fbfd]" />,
      text: "nammasamarankulfi@gmail.com",
      href: "mailto:nammasamarankulfi@gmail.com",
    },
    {
      icon: <Phone size={18} className="text-[#f9fbfd]" />,
      text: "+91 9629340194",
      href: "tel:+919629340194",
    },
    {
      icon: <Phone size={18} className="text-[#f9fbfd]" />,
      text: "+91 8489701768",
      href: "tel:+918489701768",
    },
    {
      icon: <MapPin size={18} className="text-[#f9fbfd] shrink-0" />,
      text: "Samaran Food Industries, Ilayangudi, Sivaganga District Tamilnadu - 630702",
    },
  ];

  const socialLinks = [
    {
      image: "/icons/facebook.webp",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61565219919689",
    },
    {
      image: "/icons/instagram.webp",
      label: "Instagram",
      href: "https://www.instagram.com/nammasamaranfood?igsh=MWVhb2ozeWJzdTZoYg==",
    },
    {
      image: "/icons/x.webp",
      label: "X",
      href: "https://x.com/NKulfi4677?t=eE2bZ-qJsMUlDy5g1lim5Q&s=08",
    },
  ];

  return (
    <footer className="bg-[#2F7F3D] text-white relative min-h-[360px] md:min-h-[280px] overflow-hidden">

      <div className="max-w-7xl mx-auto p-10 relative z-40">

        {/* GRID SECTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-8 lg:gap-10 pb-12">

          {/* BRAND */}
          <div className="flex flex-col space-y-5">

            <Image
              src="/samaranLogo.webp"
              alt="Samaran Logo"
              width={180}
              height={60}
              className="w-45 h-15 rounded-xl object-contain"
            />

            <p
              className="text-sm text-white leading-relaxed max-w-md"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Samaran is your trusted dairy company, proudly crafting fresh
              milk, pure paneer and delightful kulfi with authentic taste and
              guaranteed quality.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex gap-6 text-white z-50">

              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Samaran on ${item.label}`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.label} Logo`}
                    width={32}
                    height={32}
                    className={`w-8 h-8 ${
                      item.label === "Instagram"
                        ? "bg-white rounded-xl"
                        : ""
                    }`}
                  />
                </a>
              ))}

            </div>
          </div>

          {/* FOOTER LINKS */}
          {footerLinks.map((section) => (
            <div key={section.title}>

              <h4
                className="text-white text-lg font-semibold mb-6 relative pb-2 group"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {section.title}

                <span
                  className="absolute left-0 bottom-0 w-10 h-[3px] bg-linear-to-r from-[#3ca2fa] to-[#00d4ff] rounded-full group-hover:w-20 transition-all duration-500"
                />
              </h4>

              <ul className="space-y-3">

                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.path}
                      className="hover:text-[#3ca2fa] transition-colors text-white"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}

              </ul>
            </div>
          ))}

          {/* CONTACT */}
          <div>

            <h4
              className="text-white text-lg font-semibold mb-6 relative pb-2 group"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Contact Us

              <span
                className="absolute left-0 bottom-0 w-10 h-[3px] bg-linear-to-r from-[#3ca2fa] to-[#00d4ff] rounded-full group-hover:w-20 transition-all duration-500"
              />
            </h4>

            <ul className="space-y-4">

              {contactInfo.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center space-x-3"
                >
                  {item.icon}

                  {item.href ? (
                    <a
                      href={item.href}
                      className="transition-colors text-white text-sm break-all"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span
                      className="text-white text-sm"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      {item.text}
                    </span>
                  )}
                </li>
              ))}

            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col md:flex-row justify-center w-full min-h-10 rounded-xl bg-white items-center text-sm py-3">

          <p
            className="text-black"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            &copy; 2026 Samaran. All rights reserved.
          </p>

        </div>

        {/* DEVELOPER CREDIT */}
        <a
          href="https://spicycodez.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p
            className="text-center mt-4 text-sm"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Developed By SpicycodeZ ❤️
          </p>
        </a>

      </div>

    </footer>
  );
}

export default FooterSection;
