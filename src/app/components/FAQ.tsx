import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Which broadband providers do you offer in Vadodara?",
    answer:
      "We are authorized dealers for 4 major broadband providers: Jio Fiber, Airtel Xstream, GTPL, and You Broadband. Each provider has multiple plans at different speeds and price points to suit all budgets.",
  },
  {
    question: "Do I pay you or directly to the broadband company?",
    answer:
      "All payments are made directly to the broadband company — never to us. When you subscribe, you pay Jio, Airtel, GTPL, or You Broadband directly. This ensures complete financial transparency and trust. We simply facilitate the connection process at no charge to you.",
  },
  {
    question: "How fast can I get a connection installed?",
    answer:
      "In most areas of Vadodara, we can arrange same-day or next-day installation. After you choose your plan and submit your details, we coordinate with the provider's installation team immediately. Most installations happen within 24 hours.",
  },
  {
    question: "What areas in Vadodara do you serve?",
    answer:
      "We serve all major localities including Alkapuri, Gotri, Waghodia Road, Manjalpur, Karelibaug, Fatehgunj, Akota, Sama, Harni, Subhanpura, and many more. If you're unsure about your area, call us at 8799527529.",
  },
  {
    question: "Do broadband plans include OTT subscriptions like Netflix or Hotstar?",
    answer:
      "Yes! Many of our plans include popular OTT subscriptions. For example, Jio Fiber plans may include JioCinema and Netflix, while Airtel plans can include Hotstar and SonyLiv. The OTT bundle depends on the plan you choose. We'll explain all inclusions before you decide.",
  },
  {
    question: "Can I upgrade or change my plan after installation?",
    answer:
      "Absolutely. You can upgrade, downgrade, or switch plans any time by contacting the respective broadband provider directly. As your authorized partner, we can also assist you with plan changes and migrations.",
  },
  {
    question: "Is there any contract or lock-in period?",
    answer:
      "This depends on the provider and plan. Most monthly plans have no long-term lock-in. Annual plans may offer better pricing but require a 12-month commitment. We'll clearly explain the terms before you sign up.",
  },
  {
    question: "What documents do I need to get a broadband connection?",
    answer:
      "You typically need: (1) Government ID proof — Aadhaar, PAN, or Voter ID, (2) Address proof — electricity bill, rental agreement, or Aadhaar, (3) A passport-size photo. The exact requirements vary by provider, and we'll guide you through the entire documentation process.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28"
      style={{ background: "white" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{
              background: "rgba(37,99,235,0.08)",
              border: "1px solid rgba(37,99,235,0.2)",
            }}
          >
            <HelpCircle size={13} style={{ color: "#2563EB" }} />
            <span style={{ fontSize: "13px", color: "#2563EB", fontWeight: 600 }}>
              Frequently Asked Questions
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
            Everything You{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #0B57D0, #00C2FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Need to Know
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
            Got questions about getting connected? We have clear, honest answers.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div
                className="rounded-xl overflow-hidden transition-all duration-200"
                style={{
                  background: openIndex === i ? "#F8FAFC" : "white",
                  border:
                    openIndex === i
                      ? "1px solid rgba(37,99,235,0.2)"
                      : "1px solid rgba(226,232,240,0.8)",
                  boxShadow:
                    openIndex === i
                      ? "0 4px 20px rgba(37,99,235,0.06)"
                      : "none",
                }}
              >
                {/* Question */}
                <button
                  className="w-full text-left flex items-start justify-between gap-4 p-5 transition-colors"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: openIndex === i ? "#0B57D0" : "#0F172A",
                      lineHeight: 1.5,
                    }}
                  >
                    {faq.question}
                  </span>
                  <div
                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 mt-0.5"
                    style={{
                      background: openIndex === i ? "#0B57D0" : "rgba(15,23,42,0.06)",
                    }}
                  >
                    {openIndex === i ? (
                      <Minus size={13} className="text-white" />
                    ) : (
                      <Plus size={13} style={{ color: "#64748B" }} />
                    )}
                  </div>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-5 pb-5"
                        style={{ borderTop: "1px solid rgba(37,99,235,0.1)" }}
                      >
                        <p
                          className="mt-4"
                          style={{
                            fontSize: "14px",
                            color: "#475569",
                            lineHeight: 1.75,
                          }}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p style={{ fontSize: "15px", color: "#64748B" }}>
            Still have questions?{" "}
            <a
              href="https://wa.me/918799527529?text=Hello!%20I%20have%20a%20question%20about%20broadband%20in%20Vadodara."
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
              style={{ color: "#2563EB" }}
            >
              Chat with us on WhatsApp →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
