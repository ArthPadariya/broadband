import React from "react";
import { Shield, CreditCard, Zap, Infinity, HeadphonesIcon, BarChart3 } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "Authorized Partner",
    description: "We are officially authorized dealers for Jio Fiber, Airtel Xstream, GTPL, and You Broadband in Vadodara.",
    color: "#0B57D0",
    bg: "rgba(11,87,208,0.08)",
  },
  {
    icon: CreditCard,
    title: "Direct Company Payments",
    description: "All payments go directly to the broadband company — never through us. 100% transparent and secure.",
    color: "#10B981",
    bg: "rgba(16,185,129,0.08)",
  },
  {
    icon: Zap,
    title: "Same Day Activation",
    description: "Request a connection today and get it activated the same day. Our local team ensures fast setup.",
    color: "#00C2FF",
    bg: "rgba(0,194,255,0.08)",
  },
  {
    icon: Infinity,
    title: "Unlimited Data",
    description: "Every plan we offer comes with truly unlimited data — no FUP caps, no throttling after limits.",
    color: "#2563EB",
    bg: "rgba(37,99,235,0.08)",
  },
  {
    icon: HeadphonesIcon,
    title: "Local Support",
    description: "Our team is based in Vadodara. Get real support from people who know your area and your network.",
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.08)",
  },
  {
    icon: BarChart3,
    title: "Multi-Brand Comparison",
    description: "Don't settle for one option. We help you compare all 4 providers and pick what's best for your budget.",
    color: "#0B57D0",
    bg: "rgba(11,87,208,0.08)",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24" style={{ background: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: "rgba(11,87,208,0.08)", border: "1px solid rgba(11,87,208,0.18)" }}
          >
            <Shield size={14} style={{ color: "#0B57D0" }} />
            <span className="text-[#0B57D0] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
              Why Choose Us
            </span>
          </div>
          <h2
            className="text-gray-900 mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 4vw, 2.75rem)" }}
          >
            The Vadodara Broadband{" "}
            <span style={{ background: "linear-gradient(135deg, #0B57D0, #00C2FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Expert
            </span>
          </h2>
          <p
            className="text-gray-500 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem" }}
          >
            We're not just a reseller — we're your broadband advisor. We help you find the right plan for your home or business, and support you every step of the way.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description, color, bg }, index) => (
            <div
              key={title}
              className="group relative rounded-2xl p-7 transition-all duration-300 cursor-default"
              style={{
                background: "#FAFBFF",
                border: "1.5px solid rgba(0,0,0,0.06)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = `1.5px solid ${color}30`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 48px ${color}15`;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1.5px solid rgba(0,0,0,0.06)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: bg }}
              >
                <Icon size={22} style={{ color }} />
              </div>

              {/* Content */}
              <h3
                className="text-gray-900 font-bold mb-2"
                style={{ fontFamily: "'Poppins', sans-serif", fontSize: "1.05rem" }}
              >
                {title}
              </h3>
              <p
                className="text-gray-500 leading-relaxed text-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {description}
              </p>

              {/* Accent line */}
              <div
                className="absolute bottom-0 left-7 right-7 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
