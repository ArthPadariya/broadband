import React, { useState } from "react";
import {
  MapPin,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MAIN_AREAS = [
  { name: "Alkapuri", desc: "Premium Zone", icon: "📍" },
  { name: "Gotri", desc: "Residential Hub", icon: "📍" },
  { name: "Waghodia Road", desc: "Growing Area", icon: "📍" },
  { name: "Manjalpur", desc: "South Vadodara", icon: "📍" },
  { name: "Karelibaug", desc: "East Vadodara", icon: "📍" },
  { name: "Fatehgunj", desc: "Central Area", icon: "📍" },
  { name: "Nizampura", desc: "North Zone", icon: "📍" },
  { name: "Akota", desc: "West Vadodara", icon: "📍" },
  { name: "Makarpura", desc: "Industrial Hub", icon: "📍" },
  { name: "Vasna", desc: "South West", icon: "📍" },
];

const EXTRA_AREAS = [
  { name: "Sama", desc: "Airport Side", icon: "📍" },
  { name: "Sayajigunj", desc: "Commercial Area", icon: "📍" },
  { name: "Ajwa Road", desc: "Developing Zone", icon: "📍" },
  { name: "Tarsali", desc: "Residential Area", icon: "📍" },
  { name: "Harni", desc: "Airport Region", icon: "📍" },
  { name: "Chhani", desc: "North West", icon: "📍" },
  { name: "Subhanpura", desc: "Prime Residential", icon: "📍" },
  { name: "Old Padra Road", desc: "Premium Locality", icon: "📍" },
  { name: "New VIP Road", desc: "Fast Growing Area", icon: "📍" },
  { name: "Gorwa", desc: "Industrial & Residential", icon: "📍" },
];

export function ServiceAreas() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="coverage"
      className="py-24"
      style={{ background: "#F8FAFC" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{
              background: "rgba(11,87,208,0.08)",
              border:
                "1px solid rgba(11,87,208,0.18)",
            }}
          >
            <MapPin
              size={14}
              style={{ color: "#0B57D0" }}
            />

            <span
              className="text-[#0B57D0] text-sm font-medium"
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Service Coverage
            </span>
          </div>

          <h2
            className="text-gray-900 mb-4"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize:
                "clamp(1.8rem, 4vw, 2.75rem)",
            }}
          >
            We Serve All Major Areas{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #0B57D0, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              in Vadodara
            </span>
          </h2>

          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.05rem",
            }}
          >
            Our broadband experts cover every corner
            of Vadodara city. Contact us to check
            availability in your specific area.
          </p>
        </motion.div>

        {/* Main Areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {MAIN_AREAS.map(
            ({ name, desc, icon }, index) => (
              <motion.div
                key={name}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                }}
                className="group flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer transition-all duration-300 min-h-[84px]"
                style={{
                  background: "#FFFFFF",
                  border:
                    "1.5px solid rgba(0,0,0,0.07)",
                  boxShadow:
                    "0 2px 12px rgba(0,0,0,0.05)",
                }}
                onMouseEnter={(e) => {
                  (
                    e.currentTarget as HTMLElement
                  ).style.border =
                    "1.5px solid rgba(11,87,208,0.3)";

                  (
                    e.currentTarget as HTMLElement
                  ).style.boxShadow =
                    "0 8px 32px rgba(11,87,208,0.15)";

                  (
                    e.currentTarget as HTMLElement
                  ).style.background =
                    "#F0F4FF";
                }}
                onMouseLeave={(e) => {
                  (
                    e.currentTarget as HTMLElement
                  ).style.border =
                    "1.5px solid rgba(0,0,0,0.07)";

                  (
                    e.currentTarget as HTMLElement
                  ).style.boxShadow =
                    "0 2px 12px rgba(0,0,0,0.05)";

                  (
                    e.currentTarget as HTMLElement
                  ).style.background =
                    "#FFFFFF";
                }}
              >
                <span className="text-xl">
                  {icon}
                </span>

                <div>
                  <div
                    className="text-gray-900 font-semibold text-sm"
                    style={{
                      fontFamily:
                        "'Poppins', sans-serif",
                    }}
                  >
                    {name}
                  </div>

                  <div
                    className="text-gray-400 text-xs"
                    style={{
                      fontFamily:
                        "'Inter', sans-serif",
                    }}
                  >
                    {desc}
                  </div>
                </div>

                <MapPin
                  size={14}
                  className="text-[#0B57D0] opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.div>
            )
          )}
        </div>

        {/* More Locations Button */}
        <div className="flex justify-center mb-8">
          <motion.button
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.97,
            }}
            onClick={() =>
              setShowMore(!showMore)
            }
            className="px-7 py-3 rounded-2xl font-semibold flex items-center gap-3 transition-all duration-300"
            style={{
              background:
                "linear-gradient(135deg, #0B57D0, #2563EB)",
              color: "white",
              boxShadow:
                "0 10px 30px rgba(11,87,208,0.2)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {showMore
              ? "Hide Extra Locations"
              : "──── More Locations ────"}

            {showMore ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </motion.button>
        </div>

        {/* Extra Locations */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.45,
              }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
                {EXTRA_AREAS.map(
                  (
                    { name, desc, icon },
                    index
                  ) => (
                    <motion.div
                      key={name}
                      initial={{
                        opacity: 0,
                        y: 25,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 15,
                      }}
                      transition={{
                        duration: 0.35,
                        delay: index * 0.04,
                      }}
                      whileHover={{
                        y: -4,
                        scale: 1.02,
                      }}
                      className="group flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer transition-all duration-300 min-h-[84px]"
                      style={{
                        background: "#FFFFFF",
                        border:
                          "1.5px solid rgba(0,0,0,0.07)",
                        boxShadow:
                          "0 2px 12px rgba(0,0,0,0.05)",
                      }}
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLElement
                        ).style.border =
                          "1.5px solid rgba(11,87,208,0.3)";

                        (
                          e.currentTarget as HTMLElement
                        ).style.boxShadow =
                          "0 8px 32px rgba(11,87,208,0.15)";

                        (
                          e.currentTarget as HTMLElement
                        ).style.background =
                          "#F0F4FF";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLElement
                        ).style.border =
                          "1.5px solid rgba(0,0,0,0.07)";

                        (
                          e.currentTarget as HTMLElement
                        ).style.boxShadow =
                          "0 2px 12px rgba(0,0,0,0.05)";

                        (
                          e.currentTarget as HTMLElement
                        ).style.background =
                          "#FFFFFF";
                      }}
                    >
                      <span className="text-xl">
                        {icon}
                      </span>

                      <div>
                        <div
                          className="text-gray-900 font-semibold text-sm"
                          style={{
                            fontFamily:
                              "'Poppins', sans-serif",
                          }}
                        >
                          {name}
                        </div>

                        <div
                          className="text-gray-400 text-xs"
                          style={{
                            fontFamily:
                              "'Inter', sans-serif",
                          }}
                        >
                          {desc}
                        </div>
                      </div>

                      <MapPin
                        size={14}
                        className="text-[#0B57D0] opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto rounded-2xl p-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, #0B57D0, #2563EB)",
            boxShadow:
              "0 20px 60px rgba(11,87,208,0.35)",
          }}
        >
          <MapPin
            size={28}
            className="text-white/60 mx-auto mb-3"
          />

          <h3
            className="text-white font-bold mb-2"
            style={{
              fontFamily:
                "'Poppins', sans-serif",
              fontSize: "1.25rem",
            }}
          >
            Not sure if we cover your area?
          </h3>

          <p
            className="text-white/70 mb-5 text-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Drop us a message and we'll check
            availability in your exact location
            within minutes.
          </p>

          <a
            href="https://wa.me/918799527529"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{
              background:
                "rgba(255,255,255,0.15)",
              border:
                "1.5px solid rgba(255,255,255,0.3)",
              color: "white",
              fontFamily: "'Inter', sans-serif",
            }}
            onMouseEnter={(e) => {
              (
                e.currentTarget as HTMLElement
              ).style.background =
                "rgba(255,255,255,0.25)";
            }}
            onMouseLeave={(e) => {
              (
                e.currentTarget as HTMLElement
              ).style.background =
                "rgba(255,255,255,0.15)";
            }}
          >
            Check Coverage

            <ChevronRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}