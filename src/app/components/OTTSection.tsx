import React, { useState } from "react";
import { Tv2 } from "lucide-react";

import netflixLogo from "../../assets/logos/netflix.png";
import primeLogo from "../../assets/logos/prime2.png";
import hotstarLogo from "../../assets/logos/jiohotstar1.PNG";
import sonylivLogo from "../../assets/logos/sonyliv.png";
import zee5Logo from "../../assets/logos/zee5.png";
import jiocinemaLogo from "../../assets/logos/jiocinema2.png";

const OTT_PLATFORMS = [
  {
    name: "Netflix",
    logo: netflixLogo,
    color: "#E50914",
    bg: "#141414",
    glowColor: "rgba(229,9,20,0.4)",
    tagline: "Stream anything",
  },
  {
    name: "Prime Video",
    logo: primeLogo,
    color: "#00A8E1",
    bg: "#0F1111",
    glowColor: "rgba(0,168,225,0.4)",
    tagline: "Unlimited streaming",
  },
  {
    name: "Jio + Hotstar",
    logo: hotstarLogo,
    color: "#1C76E0",
    bg: "#0C0E14",
    glowColor: "rgba(28,118,224,0.4)",
    tagline: "Cricket + Originals",
  },
  {
    name: "SonyLiv",
    logo: sonylivLogo,
    color: "#F24822",
    bg: "#0D0D0D",
    glowColor: "rgba(242,72,34,0.4)",
    tagline: "Sony originals",
  },
  {
    name: "Zee5",
    logo: zee5Logo,
    color: "#7B2FF7",
    bg: "#0D0B14",
    glowColor: "rgba(123,47,247,0.4)",
    tagline: "Desi entertainment",
  },
  {
    name: "JioCinema",
    logo: jiocinemaLogo,
    color: "#4A9EF4",
    bg: "#080F1A",
    glowColor: "rgba(74,158,244,0.4)",
    tagline: "IPL & more",
  },
];

export function OTTSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="ott"
      className="py-24"
      style={{ background: "#F8FAFC" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{
              background: "rgba(11,87,208,0.08)",
              border: "1px solid rgba(11,87,208,0.18)",
            }}
          >
            <Tv2 size={14} style={{ color: "#0B57D0" }} />

            <span
              className="text-[#0B57D0] text-sm font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Entertainment Bundle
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
            Top OTT Platforms{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #0B57D0, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Included
            </span>
          </h2>

          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.05rem",
            }}
          >
            Select broadband plans come bundled with your favorite
            streaming platforms — no extra subscriptions needed.
          </p>
        </div>

        {/* TOP ROW */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 place-items-center">
          {OTT_PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              className="relative rounded-2xl p-4 w-[150px] flex flex-col items-center gap-3 cursor-pointer transition-all duration-300"
              style={{
                background:
                  hovered === platform.name
                    ? platform.bg
                    : "#FFFFFF",

                border:
                  hovered === platform.name
                    ? `1.5px solid ${platform.color}50`
                    : "1.5px solid rgba(0,0,0,0.07)",

                boxShadow:
                  hovered === platform.name
                    ? `0 20px 60px ${platform.glowColor}, 0 0 0 1px ${platform.color}20`
                    : "0 2px 12px rgba(0,0,0,0.05)",

                transform:
                  hovered === platform.name
                    ? "translateY(-6px) scale(1.03)"
                    : "translateY(0) scale(1)",
              }}
              onMouseEnter={() => setHovered(platform.name)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Logo */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    hovered === platform.name
                      ? `linear-gradient(135deg, ${platform.color}, ${platform.color}99)`
                      : `${platform.color}18`,

                  boxShadow:
                    hovered === platform.name
                      ? `0 8px 24px ${platform.glowColor}`
                      : "none",
                }}
              >
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className={`object-contain transition-all duration-300 ${
                    platform.name === "JioCinema"
                      ? "w-12 h-12 scale-150"
                      : "w-8 h-8"
                  }`}
                />
              </div>

              {/* Name */}
              <div className="text-center">
                <div
                  className="font-semibold text-sm transition-colors duration-300"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color:
                      hovered === platform.name
                        ? "white"
                        : "#1a1a2e",
                  }}
                >
                  {platform.name}
                </div>

                <div
                  className="text-xs mt-0.5 transition-colors duration-300"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color:
                      hovered === platform.name
                        ? platform.color
                        : "#9ca3af",
                  }}
                >
                  {platform.tagline}
                </div>
              </div>

              {/* Glow Overlay */}
              {hovered === platform.name && (
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 30%, ${platform.color}15 0%, transparent 70%)`,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* MANY MORE CARD */}
        <div className="flex justify-center mt-6">
          <div
            className="relative rounded-2xl p-4 w-[150px] flex flex-col items-center gap-3 cursor-pointer transition-all duration-300"
            style={{
              background:
                hovered === "& Many More"
                  ? "#0B1220"
                  : "#FFFFFF",

              border:
                hovered === "& Many More"
                  ? "1.5px solid rgba(37,99,235,0.5)"
                  : "1.5px solid rgba(0,0,0,0.07)",

              boxShadow:
                hovered === "& Many More"
                  ? "0 20px 60px rgba(37,99,235,0.35)"
                  : "0 2px 12px rgba(0,0,0,0.05)",

              transform:
                hovered === "& Many More"
                  ? "translateY(-6px) scale(1.03)"
                  : "translateY(0) scale(1)",
            }}
            onMouseEnter={() => setHovered("& Many More")}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Logo */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300"
              style={{
                background:
                  hovered === "& Many More"
                    ? "linear-gradient(135deg, #2563EB, #60A5FA)"
                    : "rgba(37,99,235,0.12)",

                boxShadow:
                  hovered === "& Many More"
                    ? "0 8px 24px rgba(37,99,235,0.35)"
                    : "none",
              }}
            >
              <div
                className="text-3xl font-bold transition-all duration-300"
                style={{
                  color:
                    hovered === "& Many More"
                      ? "#FFFFFF"
                      : "#2563EB",
                }}
              >
                ✨
              </div>
            </div>

            {/* Text */}
            <div className="text-center">
              <div
                className="font-semibold text-sm transition-colors duration-300"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color:
                    hovered === "& Many More"
                      ? "white"
                      : "#1a1a2e",
                }}
              >
                & Many More
              </div>

              <div
                className="text-xs mt-0.5 transition-colors duration-300"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color:
                    hovered === "& Many More"
                      ? "#60A5FA"
                      : "#9ca3af",
                }}
              >
                50+ OTT Apps
              </div>
            </div>

            {/* Glow Overlay */}
            {hovered === "& Many More" && (
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, rgba(37,99,235,0.15) 0%, transparent 70%)",
                }}
              />
            )}
          </div>
        </div>

        {/* Footer Note */}
        <p
          className="text-center text-gray-400 text-sm mt-10"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          OTT availability depends on the plan chosen. Ask us for
          details on which plans include these platforms.
        </p>
      </div>
    </section>
  );
}