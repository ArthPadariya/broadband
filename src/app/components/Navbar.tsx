import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, Menu, X } from "lucide-react";

/* IMPORT YOUR REAL LOGO */
import logo from "../../imports/BVClogo.jpeg";

const NAV_LINKS = [
  { label: "Providers", href: "#providers" },
  { label: "Plans", href: "#plans" },
  { label: "Coverage", href: "#coverage" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    const el = document.querySelector(href);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(11,17,32,0.92)"
            : "transparent",

          backdropFilter: scrolled
            ? "blur(20px)"
            : "none",

          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.08)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* LOGO + BRAND */}
            <div className="flex items-center gap-3">

              {/* UPDATED LOGO */}
              <div
  className="flex items-center justify-center rounded-2xl overflow-hidden"
  style={{
    width: "64px",
    height: "64px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 0 30px rgba(37,99,235,0.25)",
    backdropFilter: "blur(10px)",
  }}
>
  <img
    src={logo}
    alt="Broadband Logo"
    className="w-full h-full object-cover scale-125"
  />
</div>

              {/* TEXT */}
              <div>
                <div
                  className="text-white font-semibold text-sm leading-tight"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  Broadband Provider
                </div>

                <div
                  className="text-[#00C2FF] text-xs font-medium"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  In Vadodara
                </div>
              </div>
            </div>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200 cursor-pointer"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA BUTTONS */}
            <div className="hidden lg:flex items-center gap-3">

              {/* CALL */}
              <a
                href="tel:8799527529"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "'Inter', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "rgba(255,255,255,0.16)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "rgba(255,255,255,0.08)";
                }}
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/918799527529"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold transition-all duration-200"
                style={{
                  background:
                    "linear-gradient(135deg, #10B981, #059669)",

                  boxShadow:
                    "0 4px 15px rgba(16,185,129,0.3)",

                  fontFamily: "'Inter', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 4px 25px rgba(16,185,129,0.5)";

                  e.currentTarget.style.transform =
                    "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 4px 15px rgba(16,185,129,0.3)";

                  e.currentTarget.style.transform =
                    "translateY(0)";
                }}
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen
                ? <X size={22} />
                : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div
            className="lg:hidden"
            style={{
              background: "rgba(11,17,32,0.98)",
              backdropFilter: "blur(20px)",
              borderTop:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="px-4 py-4 flex flex-col gap-2">

              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white/80 hover:text-white text-left py-3 px-2 text-sm font-medium border-b border-white/5 last:border-0 transition-colors"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {link.label}
                </button>
              ))}

              <div className="flex gap-3 mt-3 pt-3">

                {/* MOBILE CALL */}
                <a
                  href="tel:8799527529"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm font-medium"
                  style={{
                    background:
                      "rgba(255,255,255,0.08)",

                    border:
                      "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <Phone size={14} />
                  Call Now
                </a>

                {/* MOBILE WHATSAPP */}
                <a
                  href="https://wa.me/918799527529"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm font-semibold"
                  style={{
                    background:
                      "linear-gradient(135deg, #10B981, #059669)",
                  }}
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}