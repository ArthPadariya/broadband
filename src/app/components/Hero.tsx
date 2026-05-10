import { motion } from "motion/react";
import { ArrowRight, MessageCircle, ShieldCheck, Zap, CreditCard } from "lucide-react";
import HeroIllustration from "./HeroIllustration";

const trustBadges = [
  { icon: ShieldCheck, label: "Authorized Partners", color: "#10B981" },
  { icon: CreditCard, label: "Direct Company Payment", color: "#00C2FF" },
  { icon: Zap, label: "Same Day Installation", color: "#F59E0B" },
];

const providers = ["Jio Fiber", "Airtel Xstream", "GTPL", "You Broadband"];

export default function Hero() {
  const handleContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0B1120 0%, #0F172A 50%, #080E1D 100%)",
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Large gradient blobs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,194,255,0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Top gradient */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.5), transparent)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: "rgba(37,99,235,0.1)",
                border: "1px solid rgba(37,99,235,0.3)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#00C2FF]" style={{ animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: "13px", color: "#00C2FF", fontWeight: 600 }}>
                Serving Vadodara Since 2020
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white mb-6"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "clamp(36px, 5vw, 60px)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Superfast Broadband{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00C2FF, #2563EB)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Connections
              </span>{" "}
              in Vadodara
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
              style={{
                fontSize: "18px",
                color: "#94A3B8",
                lineHeight: 1.7,
                maxWidth: "520px",
              }}
            >
              Compare and activate{" "}
              {providers.map((p, i) => (
                <span key={p}>
                  <span style={{ color: "#CBD5E1", fontWeight: 500 }}>{p}</span>
                  {i < providers.length - 2 ? ", " : i === providers.length - 2 ? " & " : ""}
                </span>
              ))}{" "}
              plans with authorized local support.
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <badge.icon size={14} style={{ color: badge.color }} />
                  <span style={{ fontSize: "13px", color: "#CBD5E1", fontWeight: 500 }}>
                    {badge.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={handleContact}
                className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #0B57D0)",
                  boxShadow: "0 8px 30px rgba(37,99,235,0.35)",
                  fontSize: "15px",
                  fontWeight: 600,
                }}
              >
                Get Connection
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
              <a
                href="https://wa.me/918799527529?text=Hello!%20I'm%20interested%20in%20a%20broadband%20connection%20in%20Vadodara."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white transition-all duration-200 hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  fontSize: "15px",
                  fontWeight: 600,
                }}
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Provider logos row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 pt-8"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <p style={{ fontSize: "12px", color: "#475569", fontWeight: 500, marginBottom: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Our Authorized Partners
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "Jio Fiber", color: "#2563EB" },
                  { name: "Airtel Xstream", color: "#EF4444" },
                  { name: "GTPL", color: "#10B981" },
                  { name: "You Broadband", color: "#8B5CF6" },
                ].map((p) => (
                  <div
                    key={p.name}
                    className="px-3 py-1.5 rounded-lg"
                    style={{
                      background: p.color + "15",
                      border: `1px solid ${p.color}30`,
                    }}
                  >
                    <span style={{ fontSize: "12px", color: p.color, fontWeight: 600 }}>
                      {p.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(248,250,252,0.05))",
        }}
      />
    </section>
  );
}
