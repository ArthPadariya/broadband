import React from "react";

const PROVIDER_BADGES = [
  { name: "Jio Fiber", color: "#0B57D0", bg: "rgba(11,87,208,0.15)", speed: "1 Gbps" },
  { name: "Airtel Xstream", color: "#FF2D20", bg: "rgba(255,45,32,0.12)", speed: "1 Gbps" },
  { name: "GTPL", color: "#10B981", bg: "rgba(16,185,129,0.12)", speed: "200 Mbps" },
  { name: "You Broadband", color: "#F59E0B", bg: "rgba(245,158,11,0.12)", speed: "300 Mbps" },
];

export function HeroIllustration() {
  return (
    <>
      <style>{`
        @keyframes ring-pulse {
          0% { transform: scale(0.85); opacity: 0.7; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes float-badge {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes float-badge-2 {
          0%, 100% { transform: translateY(0px) rotate(1deg); }
          50% { transform: translateY(-8px) rotate(-1deg); }
        }
        @keyframes float-badge-3 {
          0%, 100% { transform: translateY(-5px); }
          50% { transform: translateY(5px); }
        }
        @keyframes float-badge-4 {
          0%, 100% { transform: translateY(5px) rotate(1deg); }
          50% { transform: translateY(-7px) rotate(-1deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes dash-move {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes counter-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes data-stream {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-40px); opacity: 0; }
        }
      `}</style>

      <div className="relative w-full h-full min-h-[520px] flex items-center justify-center select-none">
        {/* Background glow orbs */}
        <div
          className="absolute"
          style={{
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "glow-pulse 3s ease-in-out infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,194,255,0.22) 0%, transparent 70%)",
            top: "30%",
            right: "15%",
          }}
        />

        {/* Animated rings */}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 120,
              height: 120,
              border: "1px solid rgba(37,99,235,0.5)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              animation: `ring-pulse 3s ease-out infinite`,
              animationDelay: `${i * 1}s`,
            }}
          />
        ))}

        {/* Rotating orbit ring */}
        <div
          className="absolute rounded-full"
          style={{
            width: 260,
            height: 260,
            border: "1px solid rgba(0,194,255,0.2)",
            borderTopColor: "rgba(0,194,255,0.6)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "spin-slow 8s linear infinite",
          }}
        >
          {/* Orbit dot */}
          <div
            className="absolute w-3 h-3 rounded-full"
            style={{
              background: "#00C2FF",
              top: -6,
              left: "50%",
              marginLeft: -6,
              boxShadow: "0 0 12px rgba(0,194,255,0.8)",
              animation: "counter-spin 8s linear infinite",
            }}
          />
        </div>

        {/* Second orbit */}
        <div
          className="absolute rounded-full"
          style={{
            width: 320,
            height: 320,
            border: "1px dashed rgba(37,99,235,0.18)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "spin-slow 14s linear infinite reverse",
          }}
        >
          <div
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: "#2563EB",
              bottom: -4,
              left: "50%",
              marginLeft: -4,
              boxShadow: "0 0 8px rgba(37,99,235,0.8)",
              animation: "counter-spin 14s linear infinite reverse",
            }}
          />
        </div>

        {/* Center icon */}
        <div
          className="absolute flex items-center justify-center rounded-2xl"
          style={{
            width: 80,
            height: 80,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "linear-gradient(135deg, #0B57D0, #2563EB)",
            boxShadow: "0 0 40px rgba(37,99,235,0.6), 0 0 80px rgba(37,99,235,0.2)",
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M5 15 Q20 0 35 15" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <path d="M9 20 Q20 8 31 20" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <path d="M13 25 Q20 16 27 25" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <circle cx="20" cy="31" r="3" fill="white"/>
          </svg>
        </div>

        {/* Provider badge: Jio Fiber - top left */}
        <div
          className="absolute flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{
            top: "12%",
            left: "4%",
            background: "rgba(15, 23, 42, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(11,87,208,0.35)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(11,87,208,0.2)",
            animation: "float-badge 4s ease-in-out infinite",
          }}
        >
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #0B57D0, #4A90E2)", fontFamily: "'Poppins', sans-serif" }}>
            J
          </div>
          <div>
            <div className="text-white text-xs font-semibold" style={{ fontFamily: "'Poppins', sans-serif" }}>Jio Fiber</div>
            <div className="text-[#00C2FF] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Up to 1 Gbps</div>
          </div>
        </div>

        {/* Provider badge: Airtel - top right */}
        <div
          className="absolute flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{
            top: "10%",
            right: "2%",
            background: "rgba(15, 23, 42, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,45,32,0.3)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,45,32,0.15)",
            animation: "float-badge-2 5s ease-in-out infinite",
          }}
        >
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #FF2D20, #FF6B35)", fontFamily: "'Poppins', sans-serif" }}>
            A
          </div>
          <div>
            <div className="text-white text-xs font-semibold" style={{ fontFamily: "'Poppins', sans-serif" }}>Airtel Xstream</div>
            <div className="text-[#FF6B35] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Up to 1 Gbps</div>
          </div>
        </div>

        {/* Speed stats card */}
        <div
          className="absolute rounded-2xl p-4"
          style={{
            bottom: "8%",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(15, 23, 42, 0.9)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(37,99,235,0.25)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            minWidth: 220,
            animation: "float-badge-3 6s ease-in-out infinite",
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Live Speed Test</span>
            <div className="w-2 h-2 rounded-full bg-[#10B981]" style={{ boxShadow: "0 0 6px #10B981", animation: "glow-pulse 1.5s ease-in-out infinite" }} />
          </div>
          <div className="flex items-end gap-1 mb-2">
            <span className="text-white font-bold" style={{ fontSize: 28, fontFamily: "'Poppins', sans-serif" }}>987</span>
            <span className="text-[#00C2FF] text-sm font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Mbps</span>
          </div>
          <div className="flex gap-1">
            {[85, 92, 78, 95, 88, 96, 91, 97, 89, 94].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: h * 0.3,
                  background: i > 7 ? "linear-gradient(to top, #2563EB, #00C2FF)" : "rgba(37,99,235,0.35)",
                  minHeight: 4,
                }}
              />
            ))}
          </div>
        </div>

        {/* GTPL badge - left middle */}
        <div
          className="absolute flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{
            top: "55%",
            left: "0%",
            background: "rgba(15, 23, 42, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(16,185,129,0.3)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            animation: "float-badge-4 4.5s ease-in-out infinite",
          }}
        >
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #10B981, #059669)", fontFamily: "'Poppins', sans-serif" }}>
            G
          </div>
          <div>
            <div className="text-white text-xs font-semibold" style={{ fontFamily: "'Poppins', sans-serif" }}>GTPL</div>
            <div className="text-[#10B981] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>200 Mbps</div>
          </div>
        </div>

        {/* You Broadband badge - right middle */}
        <div
          className="absolute flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{
            top: "52%",
            right: "0%",
            background: "rgba(15, 23, 42, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(245,158,11,0.3)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            animation: "float-badge-2 5.5s ease-in-out infinite 1s",
          }}
        >
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)", fontFamily: "'Poppins', sans-serif" }}>
            Y
          </div>
          <div>
            <div className="text-white text-xs font-semibold" style={{ fontFamily: "'Poppins', sans-serif" }}>You Broadband</div>
            <div className="text-[#F59E0B] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>300 Mbps</div>
          </div>
        </div>

        {/* Connection status card - top center */}
        <div
          className="absolute flex items-center gap-3 px-4 py-2.5 rounded-full"
          style={{
            top: "5%",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(16,185,129,0.15)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(16,185,129,0.3)",
            animation: "float-badge-3 7s ease-in-out infinite 0.5s",
          }}
        >
          <div className="w-2 h-2 rounded-full bg-[#10B981]" style={{ animation: "glow-pulse 1s ease-in-out infinite" }} />
          <span className="text-[#10B981] text-xs font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
            Same Day Installation Available
          </span>
        </div>

        {/* Floating data particles */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: i % 2 === 0 ? "#2563EB" : "#00C2FF",
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 15}%`,
              opacity: 0.6,
              animation: `glow-pulse ${1.5 + i * 0.3}s ease-in-out infinite ${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
