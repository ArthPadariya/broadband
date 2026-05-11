import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Star, MessageCircle, Zap } from "lucide-react";

const plansData = {
  "Jio Fiber": {
    color: "#2563EB",
    plans: [
      {
        name: "Silver",
        price: 399,
        speed: "30 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: [],
        features: [
          "Unlimited Data",
          "30 Mbps Speed",
          "Free Router",
          "Email Support",
        ],
        highlighted: false,
      },
      {
        name: "Gold",
        price: 699,
        speed: "100 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["JioCinema", "JioTV"],
        features: [
          "Unlimited Data",
          "100 Mbps Speed",
          "Free Router",
          "JioCinema Premium",
          "JioTV Access",
          "Priority Support",
        ],
        highlighted: true,
      },
      {
        name: "Platinum",
        price: 999,
        speed: "150 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Netflix", "Prime Video", "Hotstar", "JioCinema"],
        features: [
          "Unlimited Data",
          "150 Mbps Speed",
          "Free Router",
          "Netflix Basic",
          "Prime Video",
          "Disney+ Hotstar",
          "JioCinema Premium",
        ],
        highlighted: false,
      },
    ],
  },

  "Airtel Xstream": {
    color: "#EF4444",
    plans: [
      {
        name: "Basic",
        price: 499,
        speed: "40 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: [],
        features: [
          "Unlimited Data",
          "40 Mbps Speed",
          "Airtel Thanks Benefits",
          "Email Support",
        ],
        highlighted: false,
      },
      {
        name: "Plus",
        price: 799,
        speed: "100 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Hotstar", "SonyLiv"],
        features: [
          "Unlimited Data",
          "100 Mbps Speed",
          "Disney+ Hotstar",
          "SonyLiv Premium",
          "Xstream Play",
          "24/7 Support",
        ],
        highlighted: true,
      },
      {
        name: "Max",
        price: 1099,
        speed: "200 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Netflix", "Hotstar", "SonyLiv", "Prime Video"],
        features: [
          "Unlimited Data",
          "200 Mbps Speed",
          "Netflix",
          "Disney+ Hotstar",
          "SonyLiv",
          "Prime Video",
          "Dedicated Support",
        ],
        highlighted: false,
      },
    ],
  },

  GTPL: {
    color: "#10B981",
    plans: [
      {
        name: "Starter",
        price: 299,
        speed: "25 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: [],
        features: [
          "Unlimited Data",
          "25 Mbps Speed",
          "Budget-Friendly",
          "Local Support",
        ],
        highlighted: false,
      },
      {
        name: "Value",
        price: 499,
        speed: "50 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Zee5", "SonyLiv"],
        features: [
          "Unlimited Data",
          "50 Mbps Speed",
          "Zee5 Premium",
          "SonyLiv Access",
          "Local Support",
          "Easy Upgrade",
        ],
        highlighted: true,
      },
      {
        name: "Prime",
        price: 799,
        speed: "100 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Zee5", "SonyLiv", "Hotstar"],
        features: [
          "Unlimited Data",
          "100 Mbps Speed",
          "Zee5 Premium",
          "SonyLiv",
          "Disney+ Hotstar",
          "Priority Support",
        ],
        highlighted: false,
      },
    ],
  },

  "You Broadband": {
    color: "#8B5CF6",
    plans: [
      {
        name: "Lite",
        price: 399,
        speed: "40 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: [],
        features: [
          "Unlimited Data",
          "40 Mbps Speed",
          "Quick Setup",
          "Email Support",
        ],
        highlighted: false,
      },
      {
        name: "Smart",
        price: 599,
        speed: "75 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Prime Video", "Zee5"],
        features: [
          "Unlimited Data",
          "75 Mbps Speed",
          "Prime Video",
          "Zee5 Access",
          "24/7 Support",
          "Free Installation",
        ],
        highlighted: true,
      },
      {
        name: "Ultra",
        price: 899,
        speed: "150 Mbps",
        data: "Unlimited",
        validity: "30 days",
        otts: ["Prime Video", "Hotstar", "Zee5"],
        features: [
          "Unlimited Data",
          "150 Mbps Speed",
          "Prime Video",
          "Disney+ Hotstar",
          "Zee5 Premium",
          "Priority Support",
        ],
        highlighted: false,
      },
    ],
  },
};

type ProviderKey = keyof typeof plansData;

function PlanCard({
  plan,
  color,
  index,
}: {
  plan: (typeof plansData)["Jio Fiber"]["plans"][0];
  color: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="relative"
    >
      {plan.highlighted && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 15px ${color}50`,
          }}
        >
          <Star size={10} className="text-white fill-white" />
          <span
            style={{
              fontSize: "11px",
              color: "white",
              fontWeight: 700,
            }}
          >
            Recommended
          </span>
        </div>
      )}

      <div
        className="
          w-full
          rounded-2xl
          overflow-hidden
          transition-all
          duration-300
          hover:translate-y-[-4px]
        "
        style={{
          background: plan.highlighted
            ? "linear-gradient(135deg, #0F172A, #0B1120)"
            : "white",
          border: plan.highlighted
            ? `1px solid ${color}50`
            : "1px solid rgba(226,232,240,0.8)",
          boxShadow: plan.highlighted
            ? `0 20px 60px ${color}20, 0 8px 30px rgba(0,0,0,0.2)`
            : "0 4px 20px rgba(0,0,0,0.06)",
        }}
      >
        {/* Header */}
        <div
          className="p-5"
          style={{
            borderBottom: plan.highlighted
              ? `1px solid ${color}20`
              : "1px solid rgba(226,232,240,0.8)",
          }}
        >
          <div
            className="inline-flex px-2.5 py-1 rounded-lg mb-3"
            style={{
              background: color + "15",
              border: `1px solid ${color}30`,
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color,
                fontWeight: 600,
              }}
            >
              {plan.name}
            </span>
          </div>

          <div className="flex items-end gap-1">
            <span
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "36px",
                fontWeight: 800,
                lineHeight: 1,
                color: plan.highlighted ? "white" : "#0F172A",
              }}
            >
              ₹{plan.price}
            </span>

            <span
              style={{
                fontSize: "14px",
                color: plan.highlighted ? "#64748B" : "#94A3B8",
                paddingBottom: "5px",
              }}
            >
              /month
            </span>
          </div>

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Zap size={13} style={{ color }} />

            <span
              style={{
                fontSize: "14px",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700,
                color: plan.highlighted ? "#E2E8F0" : "#1E293B",
              }}
            >
              {plan.speed}
            </span>

            <span
              className="px-2 py-0.5 rounded-md"
              style={{
                background: "#10B98115",
                border: "1px solid #10B98130",
                fontSize: "10px",
                color: "#10B981",
                fontWeight: 600,
              }}
            >
              Unlimited Data
            </span>
          </div>
        </div>

        {/* Features */}
        <div className="p-5">
          <div className="space-y-2.5 mb-4">
            {plan.features.map((f) => (
              <div key={f} className="flex items-start gap-2.5">
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0"
                  style={{
                    background: color + "20",
                    border: `1px solid ${color}40`,
                  }}
                >
                  <Check size={9} style={{ color }} />
                </div>

                <span
                  style={{
                    fontSize: "13px",
                    color: plan.highlighted ? "#CBD5E1" : "#475569",
                    lineHeight: 1.5,
                  }}
                >
                  {f}
                </span>
              </div>
            ))}
          </div>

          {plan.otts.length > 0 && (
            <div
              className="p-3 rounded-xl"
              style={{
                background: plan.highlighted
                  ? "rgba(255,255,255,0.04)"
                  : "#F8FAFC",
                border: plan.highlighted
                  ? "1px solid rgba(255,255,255,0.07)"
                  : "1px solid rgba(226,232,240,0.8)",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  color: "#64748B",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}
              >
                OTT Included
              </p>

              <div className="flex flex-wrap gap-1.5">
                {plan.otts.map((ott) => (
                  <span
                    key={ott}
                    className="px-2 py-0.5 rounded-md"
                    style={{
                      background: color + "15",
                      border: `1px solid ${color}30`,
                      fontSize: "10px",
                      color,
                      fontWeight: 600,
                    }}
                  >
                    {ott}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="px-5 pb-5">
          <a
            href="https://wa.me/918799527529?text=Hello!%20I'm%20interested%20in%20a%20broadband%20connection%20in%20Vadodara."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl transition-all duration-200 hover:opacity-90"
            style={{
              background: plan.highlighted
                ? `linear-gradient(135deg, ${color}, ${color}CC)`
                : `${color}15`,
              border: plan.highlighted
                ? "none"
                : `1px solid ${color}30`,
              color: plan.highlighted ? "white" : color,
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            <MessageCircle size={14} />
            Get This Plan
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Plans() {
  const [activeProvider, setActiveProvider] =
    useState<ProviderKey>("Jio Fiber");

  const currentData = plansData[activeProvider];

  return (
    <section
      id="plans"
      className="py-20 lg:py-28"
      style={{ background: "#F8FAFC" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{
              background: "rgba(37,99,235,0.08)",
              border: "1px solid rgba(37,99,235,0.2)",
            }}
          >
            <Zap size={13} style={{ color: "#2563EB" }} />

            <span
              style={{
                fontSize: "13px",
                color: "#2563EB",
                fontWeight: 600,
              }}
            >
              Broadband Plans
            </span>
          </div>

          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              color: "#0F172A",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Choose the{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #0B57D0, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Perfect Plan
            </span>
          </h2>

          <p
            className="mt-3"
            style={{
              fontSize: "16px",
              color: "#64748B",
              maxWidth: "460px",
              margin: "12px auto 0",
            }}
          >
            Transparent pricing, zero hidden charges.
            All payments directly to the provider.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(Object.keys(plansData) as ProviderKey[]).map((provider) => (
            <button
              key={provider}
              onClick={() => setActiveProvider(provider)}
              className="px-5 py-2.5 rounded-xl transition-all duration-200"
              style={{
                background:
                  activeProvider === provider
                    ? `linear-gradient(135deg, ${plansData[provider].color}, ${plansData[provider].color}CC)`
                    : "white",
                color:
                  activeProvider === provider
                    ? "white"
                    : "#64748B",
                border:
                  activeProvider === provider
                    ? "none"
                    : "1px solid rgba(226,232,240,0.8)",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              {provider}
            </button>
          ))}
        </div>

        {/* Plans */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProvider}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="
              flex
              flex-wrap
              justify-center
              gap-6
            "
          >
            {currentData.plans.map((plan, i) => (
              <div
                key={plan.name}
                className="w-full max-w-[320px] pt-4"
              >
                <PlanCard
                  plan={plan}
                  color={currentData.color}
                  index={i}
                />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p
            style={{
              fontSize: "13px",
              color: "#94A3B8",
            }}
          >
            💡 Prices are indicative. Final pricing confirmed
            by the provider.
          </p>
        </motion.div>
      </div>
    </section>
  );
}