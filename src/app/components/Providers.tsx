import { motion } from "motion/react";
import { useState, useRef } from "react";
import {
  Wifi,
  CheckCircle,
  ArrowRight,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

/* LOGOS */
import jioLogo from "../../assets/logos/jiofiber1.jpeg";
import airtelLogo from "../../assets/logos/airtelxstream1.png";
import gtplLogo from "../../assets/logos/GTPL1.png";
import youLogo from "../../assets/logos/you1.jpeg";
import jioAirFiberLogo from "../../assets/logos/jioairfiber1.png";

const providers = [
  {
    id: "jio",
    name: "Jio Fiber",
    logo: jioLogo,
    tagline: "India's #1 Fiber Network",
    speed: "Up to 1 Gbps",
    startPrice: "₹399",
    color: "#2563EB",
    gradient: "from-[#1D4ED8] to-[#2563EB]",
    glowColor: "rgba(37,99,235,0.3)",
    borderGradient:
      "linear-gradient(135deg, #2563EB, #00C2FF)",
    bgGradient:
      "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(0,194,255,0.04) 100%)",
    features: [
      "Truly Unlimited Data",
      "Free Router",
      "OTT Bundle Plans",
      "24/7 Support",
    ],
    otts: ["JioCinema", "Hotstar", "Netflix", "Prime"],
    badge: "Most Popular",
    badgeColor: "#2563EB",
  },

  {
    id: "jioairfiber",
    name: "Jio AirFiber",
    logo: jioAirFiberLogo,
    tagline: "Wireless 5G Broadband",
    speed: "Up to 1 Gbps",
    startPrice: "₹599",
    color: "#6A0DAD",
    gradient: "from-[#6A0DAD] to-[#2563EB]",
    glowColor: "rgba(106,13,173,0.30)",
    borderGradient:
      "linear-gradient(135deg, #6A0DAD, #00C2FF)",
    bgGradient:
      "linear-gradient(135deg, rgba(106,13,173,0.08) 0%, rgba(0,194,255,0.04) 100%)",
    features: [
      "5G Wireless Technology",
      "No Fiber Wiring Needed",
      "13 OTT Apps Included",
      "Free WiFi Router",
    ],
    otts: [
      "JioCinema",
      "Hotstar",
      "SonyLiv",
      "Zee5",
      "Netflix",
    ],
    badge: "New Launch",
    badgeColor: "#6A0DAD",
  },

  {
    id: "airtel",
    name: "Airtel Xstream",
    logo: airtelLogo,
    tagline: "Premium Fiber Experience",
    speed: "Up to 1 Gbps",
    startPrice: "₹499",
    color: "#EF4444",
    gradient: "from-[#DC2626] to-[#EF4444]",
    glowColor: "rgba(239,68,68,0.25)",
    borderGradient:
      "linear-gradient(135deg, #EF4444, #F97316)",
    bgGradient:
      "linear-gradient(135deg, rgba(239,68,68,0.06) 0%, rgba(249,115,22,0.04) 100%)",
    features: [
      "Unlimited Data",
      "Xstream Box",
      "Smart Home Bundle",
      "Priority Support",
    ],
    otts: ["Amazon Prime", "Zee5", "Netflix"],
    badge: "Premium Pick",
    badgeColor: "#EF4444",
  },

  {
    id: "gtpl",
    name: "GTPL",
    logo: gtplLogo,
    tagline: "Local Favorite Since 2006",
    speed: "Up to 200 Mbps",
    startPrice: "₹299",
    color: "#10B981",
    gradient: "from-[#059669] to-[#10B981]",
    glowColor: "rgba(16,185,129,0.25)",
    borderGradient:
      "linear-gradient(135deg, #10B981, #06B6D4)",
    bgGradient:
      "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(6,182,212,0.04) 100%)",
    features: [
      "Unlimited Data",
      "Local Support",
      "Budget Plans",
      "Quick Setup",
    ],
    otts: ["SonyLiv", "Zee5"],
    badge: "Best Value",
    badgeColor: "#10B981",
  },

  {
    id: "you",
    name: "You Broadband",
    logo: youLogo,
    tagline: "High Speed at Smart Price",
    speed: "Up to 300 Mbps",
    startPrice: "₹399",
    color: "#D97706",
    gradient: "from-[#B45309] to-[#D97706]",
    glowColor: "rgba(217,119,6,0.25)",
    borderGradient:
      "linear-gradient(135deg, #D97706, #F59E0B)",
    bgGradient:
      "linear-gradient(135deg, rgba(217,119,6,0.08) 0%, rgba(245,158,11,0.04) 100%)",
    features: [
      "Unlimited Data",
      "Free Static IP",
      "FTP Server",
      "Doorstep Support",
    ],
    otts: ["Amazon Prime", "SonyLiv"],
    badge: "Trusted Brand",
    badgeColor: "#D97706",
  },
];

function ProviderCard({
  provider,
  index,
}: {
  provider: (typeof providers)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="relative group cursor-pointer min-w-[320px] md:min-w-[340px] flex-shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Border Glow */}
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: provider.borderGradient,
          padding: "1px",
          opacity: hovered ? 1 : 0.35,
        }}
      />

      {/* Card */}
      <div
        className="relative rounded-2xl h-full transition-all duration-300"
        style={{
          background: hovered
            ? provider.bgGradient
            : "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,1) 100%)",

          padding: "24px",
          margin: "1px",

          boxShadow: hovered
            ? `0 20px 60px ${provider.glowColor}, 0 8px 30px rgba(0,0,0,0.15)`
            : "0 4px 20px rgba(0,0,0,0.06)",

          transform: hovered
            ? "translateY(-4px)"
            : "translateY(0)",

          backdropFilter: "blur(10px)",
        }}
      >
        {/* Badge */}
        <div
          className="absolute top-4 right-4 px-3 py-1 rounded-full"
          style={{
            background: provider.badgeColor + "20",
            border: `1px solid ${provider.badgeColor}40`,
          }}
        >
          <span
            style={{
              fontSize: "11px",
              color: provider.badgeColor,
              fontWeight: 700,
            }}
          >
            {provider.badge}
          </span>
        </div>

        {/* LOGO */}
        <div className="mb-5">
          <img
            src={provider.logo}
            alt={provider.name}
            className="h-16 object-contain"
          />
        </div>

        {/* Provider Name */}
        <div className="mb-4">
          <h3
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#111827",
              lineHeight: 1.2,
            }}
          >
            {provider.name}
          </h3>

          <p
            style={{
              fontSize: "14px",
              color: "#6B7280",
              marginTop: "4px",
            }}
          >
            {provider.tagline}
          </p>
        </div>

        {/* Speed + Price */}
        <div
          className="flex items-center justify-between p-4 rounded-xl mb-5"
          style={{
            background: "rgba(0,0,0,0.03)",
            border: "1px solid rgba(0,0,0,0.05)",
          }}
        >
          <div className="flex items-center gap-2">
            <Zap
              size={15}
              style={{ color: provider.color }}
            />

            <div>
              <p
                style={{
                  fontSize: "11px",
                  color: "#6B7280",
                }}
              >
                Speed
              </p>

              <p
                style={{
                  fontSize: "15px",
                  color: "#111827",
                  fontWeight: 700,
                }}
              >
                {provider.speed}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p
              style={{
                fontSize: "11px",
                color: "#6B7280",
              }}
            >
              Starting at
            </p>

            <p
              style={{
                fontSize: "22px",
                fontWeight: 800,
                color: provider.color,
              }}
            >
              {provider.startPrice}

              <span
                style={{
                  fontSize: "11px",
                  color: "#6B7280",
                }}
              >
                /mo
              </span>
            </p>
          </div>
        </div>

        {/* OTT */}
        <div className="mb-5">
          <div
            className="flex items-center gap-2 mb-2"
            style={{
              fontSize: "13px",
              color: "#6B7280",
            }}
          >
            OTT Platforms
          </div>

          <div className="flex flex-wrap gap-2">
            {provider.otts.map((ott) => (
              <span
                key={ott}
                className="px-2 py-1 rounded-md"
                style={{
                  background: provider.color + "12",
                  color: provider.color,
                  fontSize: "11px",
                  fontWeight: 600,
                }}
              >
                {ott}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-6">
          {provider.features.map((f) => (
            <div
              key={f}
              className="flex items-center gap-2"
            >
              <CheckCircle
                size={14}
                style={{
                  color: provider.color,
                  flexShrink: 0,
                }}
              />

              <span
                style={{
                  fontSize: "14px",
                  color: "#374151",
                }}
              >
                {f}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://wa.me/918799527529"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, ${provider.color}, ${provider.color}CC)`,
            color: "white",
            fontWeight: 700,
            fontSize: "14px",
            boxShadow: hovered
              ? `0 12px 30px ${provider.glowColor}`
              : "none",
          }}
        >
          Get {provider.name}

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </motion.div>
  );
}

export default function Providers() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="providers"
      className="py-20 lg:py-28"
      style={{
        background:
          "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{
              background: "rgba(37,99,235,0.08)",
              border:
                "1px solid rgba(37,99,235,0.2)",
            }}
          >
            <Wifi
              size={13}
              style={{ color: "#2563EB" }}
            />

            <span
              style={{
                fontSize: "13px",
                color: "#2563EB",
                fontWeight: 600,
              }}
            >
              Our Providers
            </span>
          </div>

          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.15,
            }}
          >
            5 Trusted Broadband Providers,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #0B57D0, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor:
                  "transparent",
              }}
            >
              One Local Expert
            </span>
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "#64748B",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            We are authorized partners for all major
            broadband providers in Vadodara.
            Compare plans and get connected with
            local support.
          </p>
        </motion.div>

        {/* Slider Buttons */}
        <div className="flex justify-end gap-3 mb-6">
          <button
            onClick={() => scroll("left")}
            className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-105"
            style={{
              background: "#0F172A",
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-105"
            style={{
              background: "#0F172A",
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
        >
          {providers.map((provider, index) => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}