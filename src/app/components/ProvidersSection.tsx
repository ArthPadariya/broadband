import React, { useRef, useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Wifi,
  Tv2,
  CheckCircle2,
} from "lucide-react";

/* LOGOS */
import jioLogo from "../../assets/logos/jiofiber1.jpeg";
import airtelLogo from "../../assets/logos/airtelxstream1.png";
import gtplLogo from "../../assets/logos/GTPL1.png";
import youLogo from "../../assets/logos/you1.jpeg";
import jioAirfiberLogo from "../../assets/logos/jioairfiber1.png";

const PROVIDERS = [
  {
    id: "jio",
    name: "Jio Fiber",
    logo: jioLogo,
    tagline: "India's #1 Fiber Network",
    color: "#0B57D0",
    gradient: "linear-gradient(135deg, #0B57D0, #4A90E2)",
    borderGrad:
      "linear-gradient(135deg, #0B57D0, #00C2FF)",
    speed: "Up to 1 Gbps",
    startingAt: "₹399/mo",
    ott: ["JioCinema", "Hotstar", "Netflix", "Prime"],
    features: [
      "Truly Unlimited Data",
      "Free Router",
      "OTT Bundle Plans",
      "24/7 Support",
    ],
    badge: "Most Popular",
    badgeColor: "#0B57D0",
  },

  {
    id: "jioairfiber",
    name: "Jio AirFiber",
    logo: jioAirfiberLogo,
    tagline: "Wireless 5G Broadband",
    color: "#6D28D9",
    gradient: "linear-gradient(135deg, #6D28D9, #2563EB)",
    borderGrad:
      "linear-gradient(135deg, #6D28D9, #00C2FF)",
    speed: "Up to 1 Gbps",
    startingAt: "₹599/mo",
    ott: [
      "Netflix",
      "Hotstar",
      "SonyLiv",
      "Zee5",
    ],
    features: [
      "5G Wireless Technology",
      "No Fiber Wiring",
      "13 OTT Apps Included",
      "Free WiFi Router",
    ],
    badge: "New Launch",
    badgeColor: "#6D28D9",
  },

  {
    id: "airtel",
    name: "Airtel Xstream",
    logo: airtelLogo,
    tagline: "Premium Fiber Experience",
    color: "#FF2D20",
    gradient: "linear-gradient(135deg, #FF2D20, #FF6B35)",
    borderGrad:
      "linear-gradient(135deg, #FF2D20, #FF8C42)",
    speed: "Up to 1 Gbps",
    startingAt: "₹499/mo",
    ott: ["Amazon Prime", "Zee5", "Netflix"],
    features: [
      "Unlimited Data",
      "Xstream Box",
      "Smart Home Bundle",
      "Priority Support",
    ],
    badge: "Premium Pick",
    badgeColor: "#FF2D20",
  },

  {
    id: "gtpl",
    name: "GTPL",
    logo: gtplLogo,
    tagline: "Local Favorite Since 2006",
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B981, #059669)",
    borderGrad:
      "linear-gradient(135deg, #10B981, #34D399)",
    speed: "Up to 200 Mbps",
    startingAt: "₹299/mo",
    ott: ["SonyLiv", "Zee5"],
    features: [
      "Unlimited Data",
      "Local Support",
      "Budget Plans",
      "Quick Setup",
    ],
    badge: "Best Value",
    badgeColor: "#10B981",
  },

  {
    id: "you",
    name: "You Broadband",
    logo: youLogo,
    tagline: "High Speed at Smart Price",
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    borderGrad:
      "linear-gradient(135deg, #F59E0B, #FCD34D)",
    speed: "Up to 300 Mbps",
    startingAt: "₹399/mo",
    ott: ["Amazon Prime", "SonyLiv"],
    features: [
      "Unlimited Data",
      "Free Static IP",
      "FTP Server",
      "Doorstep Support",
    ],
    badge: "Trusted Brand",
    badgeColor: "#F59E0B",
  },
];

export function ProvidersSection() {
  const [hovered, setHovered] = useState<string | null>(
    null
  );

  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="providers"
      className="py-24 overflow-hidden"
      style={{ background: "#F8FAFC" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{
              background: "rgba(11,87,208,0.08)",
              border:
                "1px solid rgba(11,87,208,0.18)",
            }}
          >
            <Wifi
              size={14}
              style={{ color: "#0B57D0" }}
            />

            <span
              className="text-[#0B57D0] text-sm font-medium"
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Our Provider Network
            </span>
          </div>

          <h2
            className="text-gray-900 mb-4"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
            }}
          >
            5 Trusted Broadband Providers,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #0B57D0, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              One Local Expert
            </span>
          </h2>

          <p
            className="text-gray-500 max-w-2xl mx-auto"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.05rem",
            }}
          >
            We are authorized partners for all major
            broadband providers in Vadodara. Compare
            plans and get connected with local support.
          </p>
        </div>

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

        {/* Provider Cards Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
        >
          {PROVIDERS.map((provider) => (
            <div
              key={provider.id}
              className="relative rounded-2xl p-px cursor-pointer min-w-[320px] md:min-w-[340px] flex-shrink-0"
              style={{
                background:
                  hovered === provider.id
                    ? provider.borderGrad
                    : "rgba(0,0,0,0.08)",

                transition: "all 0.3s ease",

                boxShadow:
                  hovered === provider.id
                    ? `0 20px 60px ${provider.color}25`
                    : "0 2px 20px rgba(0,0,0,0.06)",
              }}
              onMouseEnter={() =>
                setHovered(provider.id)
              }
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className="relative rounded-2xl p-6 h-full flex flex-col"
                style={{
                  background: "#FFFFFF",

                  transform:
                    hovered === provider.id
                      ? "translateY(-4px)"
                      : "translateY(0)",

                  transition: "transform 0.3s ease",
                }}
              >
                {/* Badge */}
                {provider.badge && (
                  <div
                    className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                    style={{
                      background: provider.badgeColor,
                      fontFamily:
                        "'Inter', sans-serif",
                    }}
                  >
                    {provider.badge}
                  </div>
                )}

                {/* LOGO */}
                <div className="mb-5 flex-shrink-0">
                  <img
                    src={provider.logo}
                    alt={provider.name}
                    className="h-16 w-auto object-contain"
                  />
                </div>

                {/* Name */}
                <div className="mb-4">
                  <h3
                    className="text-gray-900 font-bold mb-1"
                    style={{
                      fontFamily:
                        "'Poppins', sans-serif",
                      fontSize: "1.1rem",
                    }}
                  >
                    {provider.name}
                  </h3>

                  <p
                    className="text-gray-400 text-sm"
                    style={{
                      fontFamily:
                        "'Inter', sans-serif",
                    }}
                  >
                    {provider.tagline}
                  </p>
                </div>

                {/* Speed & Price */}
                <div
                  className="flex items-center justify-between px-4 py-3 rounded-xl mb-4"
                  style={{
                    background: `${provider.color}08`,
                  }}
                >
                  <div>
                    <div
                      className="text-xs text-gray-400 font-medium mb-0.5"
                      style={{
                        fontFamily:
                          "'Inter', sans-serif",
                      }}
                    >
                      Speed
                    </div>

                    <div
                      className="font-bold text-gray-900"
                      style={{
                        fontFamily:
                          "'Poppins', sans-serif",
                        fontSize: "0.9rem",
                      }}
                    >
                      {provider.speed}
                    </div>
                  </div>

                  <div className="text-right">
                    <div
                      className="text-xs text-gray-400 font-medium mb-0.5"
                      style={{
                        fontFamily:
                          "'Inter', sans-serif",
                      }}
                    >
                      Starting at
                    </div>

                    <div
                      className="font-bold"
                      style={{
                        color: provider.color,
                        fontFamily:
                          "'Poppins', sans-serif",
                        fontSize: "0.9rem",
                      }}
                    >
                      {provider.startingAt}
                    </div>
                  </div>
                </div>

                {/* OTT */}
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Tv2
                      size={13}
                      className="text-gray-400"
                    />

                    <span
                      className="text-xs text-gray-400 font-medium"
                      style={{
                        fontFamily:
                          "'Inter', sans-serif",
                      }}
                    >
                      OTT Platforms
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {provider.ott.map((app) => (
                      <span
                        key={app}
                        className="px-2 py-0.5 rounded-md text-xs font-medium"
                        style={{
                          background: `${provider.color}12`,
                          color: provider.color,
                          fontFamily:
                            "'Inter', sans-serif",
                        }}
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="flex-1 mb-5">
                  {provider.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 mb-1.5"
                    >
                      <CheckCircle2
                        size={13}
                        style={{
                          color: provider.color,
                          flexShrink: 0,
                        }}
                      />

                      <span
                        className="text-gray-600 text-sm"
                        style={{
                          fontFamily:
                            "'Inter', sans-serif",
                        }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200"
                  style={{
                    background:
                      hovered === provider.id
                        ? provider.gradient
                        : `${provider.color}15`,

                    color:
                      hovered === provider.id
                        ? "white"
                        : provider.color,

                    fontFamily:
                      "'Inter', sans-serif",
                  }}
                  onClick={() => {
                    const el =
                      document.querySelector(
                        "#contact"
                      );

                    if (el)
                      el.scrollIntoView({
                        behavior: "smooth",
                      });
                  }}
                >
                  Get {provider.name}

                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}