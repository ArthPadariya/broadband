import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  Zap,
  Tv2,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PROVIDER_TABS = [
  {
    id: "jio",
    label: "Jio Fiber",
    color: "#0B57D0",
    initial: "J",
    gradient: "linear-gradient(135deg, #0B57D0, #4A90E2)",
  },

  {
    id: "jioairfiber",
    label: "Jio AirFiber",
    color: "#7C3AED",
    initial: "A",
    gradient: "linear-gradient(135deg, #7C3AED, #A855F7)",
  },

  {
    id: "airtel",
    label: "Airtel Xstream",
    color: "#FF2D20",
    initial: "A",
    gradient: "linear-gradient(135deg, #FF2D20, #FF6B35)",
  },

  {
    id: "gtpl",
    label: "GTPL",
    color: "#10B981",
    initial: "G",
    gradient: "linear-gradient(135deg, #10B981, #059669)",
  },

  {
    id: "you",
    label: "You Broadband",
    color: "#F59E0B",
    initial: "Y",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
  },
];

const PLANS = {
  jio: [
    {
      name: "JioFiber Smart",
      speed: "30 Mbps",
      price: "₹399",
      data: "Unlimited",
      ott: [],
      features: [
        "30 Mbps Speed",
        "Unlimited Data",
        "Free Router",
        "Voice Calling",
        "Local Support",
      ],
      recommended: false,
    },

    {
      name: "JioFiber Plus",
      speed: "100 Mbps",
      price: "₹699",
      data: "Unlimited",
      ott: [],
      features: [
        "100 Mbps Speed",
        "Unlimited Data",
        "2 OTT Apps",
        "Free Installation",
        "24/7 Support",
      ],
      recommended: true,
    },

    {
      name: "JioFiber Premium",
      speed: "150 Mbps",
      price: "₹999",
      data: "Unlimited",
      ott: [],
      features: [
        "150 Mbps Speed",
        "Unlimited Data",
        "Premium OTT",
        "Priority Support",
        "Free Router",
      ],
      recommended: false,
    },

    {
      name: "JioFiber Max",
      speed: "300 Mbps",
      price: "₹1499",
      data: "Unlimited",
      ott: [],
      features: [
        "300 Mbps Speed",
        "Unlimited Data",
        "Smart Router",
        "VIP Support",
      ],
      recommended: false,
    },
  ],

  jioairfiber: [
    {
      name: "Jio AirFiber 30",
      speed: "30 Mbps",
      price: "₹599",
      data: "Unlimited",
      ott: [
        "JioCinema",
        "Disney+ Hotstar",
        "SonyLiv",
        "Zee5",
        "Netflix",
        "Amazon Prime Lite",
      ],
      features: [
        "AirFiber Technology",
        "30 Mbps Speed",
        "Unlimited Data",
        "13 OTT Apps",
        "WiFi Included",
        "800+ TV Channels",
      ],
      recommended: false,
    },

    {
      name: "Jio AirFiber 30 Plus",
      speed: "30 Mbps",
      price: "₹888",
      data: "Unlimited",
      ott: [
        "JioCinema",
        "Disney+ Hotstar",
        "SonyLiv",
        "Zee5",
        "Netflix",
        "Amazon Prime Lite",
      ],
      features: [
        "AirFiber Technology",
        "30 Mbps Speed",
        "Unlimited Data",
        "Premium OTT Bundle",
        "Free Installation",
        "Smart WiFi",
      ],
      recommended: false,
    },

    {
      name: "Jio AirFiber 100",
      speed: "100 Mbps",
      price: "₹899",
      data: "Unlimited",
      ott: [
        "JioCinema",
        "Disney+ Hotstar",
        "SonyLiv",
        "Zee5",
        "Netflix",
        "Amazon Prime Lite",
      ],
      features: [
        "AirFiber Technology",
        "100 Mbps Speed",
        "Unlimited Data",
        "13 OTT Apps",
        "HD Streaming",
        "Free Installation",
      ],
      recommended: true,
    },

    {
      name: "Jio AirFiber Max",
      speed: "100 Mbps",
      price: "₹1199",
      data: "Unlimited",
      ott: [
        "JioCinema",
        "Disney+ Hotstar",
        "SonyLiv",
        "Zee5",
        "Netflix",
        "Amazon Prime Lite",
      ],
      features: [
        "AirFiber Technology",
        "100 Mbps Speed",
        "Unlimited Data",
        "Premium OTT Bundle",
        "Priority Support",
        "Smart WiFi Router",
      ],
      recommended: false,
    },
  ],

  airtel: [
    {
      name: "Airtel Basic",
      speed: "30 Mbps",
      price: "₹599",
      data: "Unlimited",
      ott: ["Zee5", "JioHotstar"],
      features: [
        "40 Mbps Speed",
        "Unlimited Data",
        "Free Router",
        "Landline Calling",
        "Basic Support",
      ],
      recommended: false,
    },

    {
      name: "Airtel Entertainment",
      speed: "100 Mbps",
      price: "₹899",
      data: "Unlimited",
      ott: ["Zee5", "JioHotstar"],
      features: [
        "100 Mbps Speed",
        "Unlimited Data",
        "OTT Included",
        "Free Installation",
        "WiFi Router",
      ],
      recommended: false,
    },

    {
      name: "Airtel Advanced",
      speed: "200 Mbps",
      price: "₹1199",
      data: "Unlimited",
      ott: [
        "Amazon Prime",
        "Netflix",
        "Jio + Hotstar",
        "Apple TV+",
        "Zee5",
      ],
      features: [
        "200 Mbps Speed",
        "Unlimited Data",
        "5 OTT Apps",
        "Xstream Box",
        "24/7 Support",
      ],
      recommended: true,
    },

    {
      name: "Airtel Advanced 300",
      speed: "300 Mbps",
      price: "₹1599",
      data: "Unlimited",
      ott: [
        "Amazon Prime",
        "Netflix",
        "Jio + Hotstar",
        "Apple TV+",
        "Zee5",
      ],
      features: [
        "300 Mbps Speed",
        "Unlimited Data",
        "5 OTT Apps",
        "Xstream Box",
        "24/7 Support",
      ],
      recommended: false,
    },

    {
      name: "Airtel Ultra",
      speed: "1 Gbps",
      price: "₹3,999",
      data: "Unlimited",
      ott: [
        "Amazon Prime",
        "Netflix",
        "Jio + Hotstar",
        "Apple TV+",
        "Zee5",
      ],
      features: [
        "1 Gbps Speed",
        "Unlimited Data",
        "WiFi 6 Router",
        "Premium OTT",
        "Priority Support",
      ],
      recommended: false,
    },
  ],

  gtpl: [
    {
      name: "GTPL Starter",
      speed: "60 Mbps",
      price: "₹667",
      data: "Unlimited",
      ott: [],
      features: [
        "60 Mbps Speed",
        "Unlimited Data",
        "Budget Friendly",
        "Quick Setup",
        "Local Support",
        "Tax Included",
      ],
      recommended: false,
    },

    {
      name: "GTPL Popular",
      speed: "80 Mbps",
      price: "₹683",
      data: "Unlimited",
      ott: [],
      features: [
        "80 Mbps Speed",
        "Unlimited Data",
        "Free Modem",
        "Same Day Activation",
        "Tax Included",
        "Quick Setup",
      ],
      recommended: true,
    },

    {
      name: "GTPL Perfect",
      speed: "100 Mbps",
      price: "₹700",
      data: "Unlimited",
      ott: [],
      features: [
        "100 Mbps Speed",
        "Unlimited Data",
        "Budget Friendly",
        "Quick Setup",
        "Local Support",
        "Tax Included",
      ],
      recommended: false,
    },

    {
      name: "GTPL Turbo",
      speed: "150 Mbps",
      price: "₹825",
      data: "Unlimited",
      ott: [],
      features: [
        "150 Mbps Speed",
        "Unlimited Data",
        "Free Installation",
        "Priority Support",
        "Quick Setup",
        "Tax Included",
      ],
      recommended: false,
    },

    {
      name: "GTPL Mega",
      speed: "200 Mbps",
      price: "₹883",
      data: "Unlimited",
      ott: [],
      features: [
        "200 Mbps Speed",
        "Unlimited Data",
        "Free Installation",
        "Priority Support",
        "Quick Setup",
        "Tax Included",
      ],
      recommended: false,
    },

    {
      name: "GTPL Family Pack",
      speed: "300 Mbps",
      price: "₹1415",
      data: "Unlimited",
      ott: [],
      features: [
        "300 Mbps Speed",
        "Unlimited Data",
        "Free Installation",
        "Priority Support",
        "Quick Setup",
        "Tax Included",
      ],
      recommended: false,
    },
  ],

  you: [
    {
      name: "You Basic",
      speed: "30 Mbps",
      price: "₹299",
      data: "Unlimited",
      ott: [],
      features: [
        "30 Mbps Speed",
        "Unlimited Data",
        "Free Setup",
        "Local Support",
        "Budget Plan",
      ],
      recommended: false,
    },

    {
      name: "You Standard",
      speed: "40 Mbps",
      price: "₹783",
      data: "Unlimited",
      ott: [],
      features: [
        "40 Mbps Speed",
        "Unlimited Data",
        "Free Installation",
        "24/7 Support",
      ],
      recommended: true,
    },

    {
      name: "You 60",
      speed: "60 Mbps",
      price: "₹699",
      data: "Unlimited",
      ott: [],
      features: [
        "60 Mbps Speed",
        "Unlimited Data",
        "Free Installation",
        "24/7 Support",
      ],
      recommended: false,
    },

    {
      name: "You Premium",
      speed: "100 Mbps",
      price: "₹817",
      data: "Unlimited",
      ott: [],
      features: [
        "100 Mbps Speed",
        "Unlimited Data",
        "Free Router",
        "Priority Support",
      ],
      recommended: false,
    },

    {
      name: "You Premium 200",
      speed: "200 Mbps",
      price: "₹1112",
      data: "Unlimited",
      ott: [],
      features: [
        "200 Mbps Speed",
        "Unlimited Data",
        "Free Router",
        "Priority Support",
      ],
      recommended: false,
    },
  ],
};
export function PlansSection() {
  const [activeTab, setActiveTab] =
  useState<keyof typeof PLANS>("jio");

  const activeProvider = PROVIDER_TABS.find(
    (t) => t.id === activeTab
  )!;

  const plans = PLANS[activeTab];

  useEffect(() => {
    const container = document.getElementById("plans-slider");

    if (container) {
      container.scrollLeft = 0;
    }
  }, [activeTab]);

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("plans-slider");

    if (container) {
      container.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="plans"
      className="py-24 overflow-hidden relative"
      style={{ background: "#0F172A" }}
    >
      {/* Background Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(37,99,235,0.12), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{
              background: "rgba(37,99,235,0.15)",
              border: "1px solid rgba(37,99,235,0.3)",
            }}
          >
            <Zap size={14} className="text-[#00C2FF]" />
            <span className="text-[#00C2FF] text-sm font-medium">
              Broadband Plans
            </span>
          </div>

          <h2
            className="text-white text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Choose Your{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #2563EB, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Perfect Plan
            </span>
          </h2>

          <p className="text-white/50 max-w-xl mx-auto">
            Unlimited broadband plans with OTT benefits and local
            support in Vadodara.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {PROVIDER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
              style={{
                background:
                  activeTab === tab.id
                    ? tab.gradient
                    : "rgba(255,255,255,0.05)",
                color:
                  activeTab === tab.id
                    ? "#fff"
                    : "rgba(255,255,255,0.7)",
                border:
                  activeTab === tab.id
                    ? "none"
                    : "1px solid rgba(255,255,255,0.08)",
                boxShadow:
                  activeTab === tab.id
                    ? `0 10px 30px ${tab.color}40`
                    : "none",
              }}
            >
              <div
                className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold text-white"
                style={{ background: tab.gradient }}
              >
                {tab.initial}
              </div>

              {tab.label}
            </button>
          ))}
        </div>

        {/* Slider Buttons */}
        <div className="hidden md:flex justify-end gap-3 mb-5">
          <button
            onClick={() => scroll("left")}
            className="w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/10 text-white hover:scale-105 transition"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/10 text-white hover:scale-105 transition"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Slider */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            id="plans-slider"
            className="
flex
gap-5
overflow-x-auto
scroll-smooth
snap-x
snap-mandatory
pb-4
no-scrollbar
md:justify-start
justify-start
"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={`${activeTab}-${plan.name}-${plan.speed}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 20px 50px ${activeProvider.color}35`,
                }}
                className="
w-full
max-w-[320px]
sm:max-w-[340px]
snap-center
rounded-3xl
relative
overflow-hidden
flex-shrink-0
mx-auto
"
                style={{
                  background: plan.recommended
                    ? `linear-gradient(135deg, ${activeProvider.color}20, rgba(255,255,255,0.03))`
                    : "rgba(255,255,255,0.04)",

                  border: plan.recommended
                    ? "1px solid rgba(255,255,255,0.15)"
                    : "1px solid rgba(255,255,255,0.08)",

                  backdropFilter: "blur(18px)",

                  boxShadow: plan.recommended
                    ? `0 0 35px ${activeProvider.color}25`
                    : "0 10px 30px rgba(0,0,0,0.2)",
                }}
              >
                {/* Recommended Glow */}
                {plan.recommended && (
                  <motion.div
                    animate={{
                      opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                    }}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at top, ${activeProvider.color}25, transparent 70%)`,
                    }}
                  />
                )}

                {/* Badge */}
                {plan.recommended && (
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-white text-xs font-semibold z-10"
                    style={{
                      background: activeProvider.gradient,
                    }}
                  >
                    ⭐ Recommended
                  </div>
                )}

                <div className="p-5 relative z-10">
                  {/* Name */}
                  <div className="mb-5">
                    <h3 className="text-white text-xl font-bold mb-3">
                      {plan.name}
                    </h3>

                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: `${activeProvider.color}20`,
                        color: activeProvider.color,
                      }}
                    >
                      <Zap size={11} />
                      {plan.speed}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-white/10">
                    <div className="flex items-end gap-1">
                      <span className="text-white text-4xl font-bold">
                        {plan.price}
                      </span>

                      <span className="text-white/40 mb-2">
                        /month
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <CheckCircle2
                        size={15}
                        className="text-[#10B981]"
                      />

                      <span className="text-[#10B981] text-sm">
                        {plan.data} Data
                      </span>
                    </div>
                  </div>

                  {/* OTT */}
                  {plan.ott.length > 0 && (
                    <div className="mb-5">
                      <div className="flex items-center gap-2 mb-3 text-white/50 text-sm">
                        <Tv2 size={14} />
                        OTT Included
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {plan.ott.map((app) => (
                          <span
                            key={app}
                            className="px-3 py-1 rounded-lg text-xs"
                            style={{
                              background: `${activeProvider.color}15`,
                              border: `1px solid ${activeProvider.color}25`,
                              color: activeProvider.color,
                            }}
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Features */}
                  <div className="space-y-3 mb-7">
                    {plan.features.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle2
                          size={15}
                          style={{ color: activeProvider.color }}
                        />

                        <span className="text-white/70 text-sm">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.a
                    href="https://wa.me/918799527529"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold transition-all duration-300"
                    style={{
                      background: plan.recommended
                        ? activeProvider.gradient
                        : "rgba(255,255,255,0.08)",

                      border: plan.recommended
                        ? "none"
                        : "1px solid rgba(255,255,255,0.08)",

                      color: "#fff",

                      boxShadow: plan.recommended
                        ? `0 10px 30px ${activeProvider.color}40`
                        : "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!plan.recommended) {
                        e.currentTarget.style.background =
                          activeProvider.gradient;

                        e.currentTarget.style.boxShadow =
                          `0 10px 30px ${activeProvider.color}40`;

                        e.currentTarget.style.border = "none";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!plan.recommended) {
                        e.currentTarget.style.background =
                          "rgba(255,255,255,0.08)";

                        e.currentTarget.style.boxShadow = "none";

                        e.currentTarget.style.border =
                          "1px solid rgba(255,255,255,0.08)";
                      }
                    }}
                  >
                    <MessageCircle size={16} />
                    Get This Plan
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <p className="text-center text-white/30 text-sm mt-10">
          💳 All payments are made directly to the broadband
          company — 100% transparent & secure.
        </p>
      </div>
    </section>
  );
} 