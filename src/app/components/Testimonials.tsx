import React from "react";
import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const TESTIMONIALS = [
  {
    name: "Rajesh Patel",
    role: "Business Owner, Alkapuri",
    avatar: "https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYW4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzgzNTUxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
    review: "Got Jio Fiber installed the same day I called. The team was professional, quick, and explained everything clearly. My office connection is now blazing fast!",
    provider: "Jio Fiber",
    providerColor: "#0B57D0",
    plan: "JioFiber Plus - 100 Mbps",
  },
  {
    name: "Priya Shah",
    role: "Homemaker, Gotri",
    avatar: "https://images.unsplash.com/photo-1644335326474-544fbcf8855f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB3b21hbiUyMHByb2Zlc3Npb25hbCUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzgzNTUxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
    review: "Switched from local cable to Airtel Xstream through these guys. The comparison they did helped me save ₹200/month with a better plan. Highly recommend!",
    provider: "Airtel Xstream",
    providerColor: "#FF2D20",
    plan: "Airtel Advanced - 200 Mbps",
  },
  {
    name: "Amit Mehta",
    role: "Software Engineer, Karelibaug",
    avatar: "https://images.unsplash.com/photo-1584940120505-117038d90b05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBidXNpbmVzc21hbiUyMGNvbmZpZGVudCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODM1NTEwMXww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
    review: "Work from home demands stable internet. They helped me pick the right GTPL plan with static IP for video calls. Zero downtime in 6 months. Excellent local support!",
    provider: "GTPL",
    providerColor: "#10B981",
    plan: "GTPL Premium - 100 Mbps",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24" style={{ background: "#0F172A" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.3)" }}
          >
            <Star size={14} className="text-[#00C2FF]" fill="#00C2FF" />
            <span className="text-[#00C2FF] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
              Customer Stories
            </span>
          </div>
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 4vw, 2.75rem)" }}
          >
            Trusted by Thousands of{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #00C2FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Vadodara Residents
            </span>
          </h2>
          <p
            className="text-white/50 max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Real stories from real customers across Vadodara who found their perfect broadband plan with us.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="relative rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 group"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = `1px solid ${t.providerColor}30`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${t.providerColor}15`;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Quote icon */}
              <div
                className="absolute top-5 right-6 opacity-30"
                style={{ color: t.providerColor }}
              >
                <Quote size={32} />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} style={{ color: "#F59E0B" }} fill="#F59E0B" />
                ))}
              </div>

              {/* Review */}
              <p
                className="text-white/70 leading-relaxed text-sm flex-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                "{t.review}"
              </p>

              {/* Provider badge */}
              <div
                className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background: `${t.providerColor}18`,
                  color: t.providerColor,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: t.providerColor }} />
                {t.plan}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0" style={{ border: `2px solid ${t.providerColor}40` }}>
                  <ImageWithFallback
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {t.name}
                  </div>
                  <div className="text-white/40 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto">
          {[
            { value: "10,000+", label: "Happy Customers" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "Same Day", label: "Installation" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="font-bold mb-1"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "1.6rem",
                  background: "linear-gradient(135deg, #2563EB, #00C2FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {value}
              </div>
              <div className="text-white/40 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}