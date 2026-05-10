import React from "react";
import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from "lucide-react";
import logo from "../../imports/BVClogo.jpeg";

const QUICK_LINKS = [
  { label: "Our Providers", href: "#providers" },
  { label: "Broadband Plans", href: "#plans" },
  { label: "OTT Bundles", href: "#ott" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Coverage Areas", href: "#coverage" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const PROVIDERS_LINKS = [
  { label: "Jio Fiber", color: "#4A90E2" },
  { label: "Airtel Xstream", color: "#FF6B35" },
  { label: "GTPL", color: "#10B981" },
  { label: "You Broadband", color: "#F59E0B" },
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#080E1C", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden"
                style={{ boxShadow: "0 0 20px rgba(37,99,235,0.3)" }}>
                <img src={logo} alt="BVC Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Broadband Provider
                </div>
                <div className="text-[#00C2FF] text-xs" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  In Vadodara
                </div>
              </div>
            </div>

            <p
              className="text-white/40 text-sm leading-relaxed mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Authorized broadband partner helping Vadodara residents compare and activate broadband plans from trusted brands.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-3">
              <a href="tel:8799527529" className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <Phone size={13} style={{ color: "#00C2FF", flexShrink: 0 }} />
                +91 87995 27529
              </a>
              <a href="mailto:broadbandvadodaracity@gmail.com" className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors text-sm break-all" style={{ fontFamily: "'Inter', sans-serif" }}>
                <Mail size={13} style={{ color: "#2563EB", flexShrink: 0 }} />
                broadbandvadodaracity@gmail.com
              </a>
              <div className="flex items-center gap-2.5 text-white/50 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <MapPin size={13} style={{ color: "#10B981", flexShrink: 0 }} />
                Vadodara, Gujarat, India
              </div>
              <a
                href="https://broadbandvadodaracity.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors text-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <ExternalLink size={13} style={{ color: "#F59E0B", flexShrink: 0 }} />
                broadbandvadodaracity.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-white font-semibold mb-5"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.9rem" }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/40 hover:text-white text-sm transition-colors text-left"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4
              className="text-white font-semibold mb-5"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.9rem" }}
            >
              Our Providers
            </h4>
            <ul className="flex flex-col gap-2.5 mb-7">
              {PROVIDERS_LINKS.map((p) => (
                <li key={p.label}>
                  <button
                    onClick={() => handleNavClick("#providers")}
                    className="flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>

            <h4
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.9rem" }}
            >
              More
            </h4>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.slice(4).map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/40 hover:text-white text-sm transition-colors text-left"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Column */}
          <div>
            <h4
              className="text-white font-semibold mb-5"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.9rem" }}
            >
              Get Connected Today
            </h4>
            <p
              className="text-white/40 text-sm mb-5 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Ready for superfast broadband? Get in touch and we'll help you find the perfect plan in minutes.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/918799527529"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-white text-sm font-semibold transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #10B981, #059669)",
                  boxShadow: "0 4px 16px rgba(16,185,129,0.3)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
              <a
                href="tel:8799527529"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-white text-sm font-semibold transition-all duration-200"
                style={{
                  background: "rgba(11,87,208,0.2)",
                  border: "1px solid rgba(11,87,208,0.35)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <Phone size={15} />
                +91 87995 27529
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Statement Bar */}
      <div style={{ background: "rgba(37,99,235,0.08)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-start gap-3">
            <div
              className="w-1 flex-shrink-0 rounded-full mt-1"
              style={{ height: 36, background: "linear-gradient(to bottom, #2563EB, #00C2FF)" }}
            />
            <p
              className="text-white/40 text-xs leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span className="text-white/60 font-medium">Trust Statement: </span>
              We are authorized broadband partners. All payments are made directly to the respective broadband company for complete transparency and customer trust. We do not collect any payments on behalf of the providers.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p
              className="text-white/25 text-xs"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © 2025 Broadband Provider In Vadodara. All rights reserved.
            </p>
            <p
              className="text-white/25 text-xs"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Designed and Developed By APFP Universal
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
