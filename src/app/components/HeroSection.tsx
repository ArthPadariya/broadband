import React from "react";
import { Phone, MessageCircle, Shield, Zap, Clock, ChevronRight } from "lucide-react";
import { HeroIllustration } from "./HeroIllustration";

const TRUST_BADGES = [
  { icon: Shield, label: "Authorized Partners" },
  { icon: Zap, label: "Direct Company Payment" },
  { icon: Clock, label: "Same Day Installation" },
];

export function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0B1120" }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(37,99,235,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.15) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Background gradient orbs */}
      <div
        className="absolute"
        style={{
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(11,87,208,0.12) 0%, transparent 65%)",
          top: "-200px",
          left: "-200px",
          pointerEvents: "none",
        }}
      />
      <div
        className="absolute"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,194,255,0.08) 0%, transparent 65%)",
          bottom: "-100px",
          right: "10%",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full"
              style={{
                background: "rgba(37,99,235,0.12)",
                border: "1px solid rgba(37,99,235,0.3)",
              }}>
              <div className="w-2 h-2 rounded-full bg-[#00C2FF]"
                style={{ boxShadow: "0 0 8px rgba(0,194,255,0.8)" }} />
              <span className="text-[#00C2FF] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                Trusted by 10,000+ Vadodara Residents
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1
                className="text-white leading-tight mb-4"
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
                Superfast Broadband{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #2563EB, #00C2FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Connections
                </span>{" "}
                in Vadodara
              </h1>
              <p
                className="text-white/60 leading-relaxed"
                style={{
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  fontFamily: "'Inter', sans-serif",
                  maxWidth: 520,
                }}
              >
                Compare and activate Jio Fiber, Airtel Xstream, GTPL & You Broadband plans with authorized local support — right here in Vadodara.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <Icon size={14} className="text-[#10B981]" />
                  <span className="text-white/80 text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleScroll("#contact")}
                className="group flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-white font-semibold transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #0B57D0, #2563EB)",
                  boxShadow: "0 8px 30px rgba(37,99,235,0.4)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 40px rgba(37,99,235,0.6)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 30px rgba(37,99,235,0.4)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                Get Connection
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://wa.me/918799527529"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-white font-semibold transition-all duration-300"
                style={{
                  background: "rgba(16,185,129,0.12)",
                  border: "1.5px solid rgba(16,185,129,0.4)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(16,185,129,0.2)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(16,185,129,0.12)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 pt-2">
              {[
                { value: "4+", label: "Top Providers" },
                { value: "10K+", label: "Happy Customers" },
                { value: "Same Day", label: "Installation" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-white font-bold text-xl" style={{ fontFamily: "'Poppins', sans-serif" }}>{value}</div>
                  <div className="text-white/40 text-xs font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="relative h-[480px] lg:h-[560px]">
            <HeroIllustration />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to top, #F8FAFC, transparent)" }}
      />
    </section>
  );
}
