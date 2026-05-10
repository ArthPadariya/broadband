import React from "react";
import { Shield, Infinity, Tv2, Zap, Lock } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Shield, label: "Authorized Dealer", color: "#0B57D0" },
  { icon: Infinity, label: "Unlimited Plans", color: "#2563EB" },
  { icon: Tv2, label: "OTT Bundles", color: "#00C2FF" },
  { icon: Zap, label: "Fast Installation", color: "#10B981" },
  { icon: Lock, label: "Secure Process", color: "#0B57D0" },
];

export function TrustBar() {
  return (
    <section
      style={{
        background: "#F8FAFC",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:gap-16">
          {TRUST_ITEMS.map(({ icon: Icon, label, color }, i) => (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2.5 group">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  <Icon size={16} style={{ color }} />
                </div>
                <span
                  className="text-gray-700 font-medium whitespace-nowrap"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem" }}
                >
                  {label}
                </span>
              </div>
              {i < TRUST_ITEMS.length - 1 && (
                <div className="hidden md:block w-px h-5 bg-gray-200" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
