import React from "react";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const FAQS = [
  {
    q: "Are you an officially authorized broadband dealer?",
    a: "Yes! We are officially authorized partners for Jio Fiber, Airtel Xstream, GTPL, and You Broadband in Vadodara. You can verify our authorization through each provider's official channels.",
  },
  {
    q: "How do I make payment for my broadband connection?",
    a: "All payments are made directly to the broadband company — never through us. You pay via the company's official app, website, or payment link. This ensures 100% transparency and customer trust.",
  },
  {
    q: "Can I get broadband installed on the same day?",
    a: "Yes, in most cases we offer same-day installation for areas covered in Vadodara. Our local team ensures quick setup once your application is approved by the provider.",
  },
  {
    q: "Which broadband provider is best for Vadodara?",
    a: "It depends on your location, budget, and usage. Jio Fiber offers the widest coverage and best OTT bundles. Airtel Xstream is premium with excellent speeds. GTPL is budget-friendly. You Broadband offers great value with static IPs. We help you compare and choose the best fit.",
  },
  {
    q: "Do all plans come with truly unlimited data?",
    a: "Yes, all plans we offer have truly unlimited data without any FUP (Fair Usage Policy) caps. You get the advertised speed throughout the month without throttling.",
  },
  {
    q: "What areas in Vadodara do you cover?",
    a: "We cover all major areas including Alkapuri, Gotri, Waghodia Road, Manjalpur, Karelibaug, Fatehgunj, Nizampura, Akota, Makarpura, Vasna, and more. Contact us to check availability in your exact location.",
  },
  {
    q: "Can I switch from my existing broadband provider?",
    a: "Absolutely! We can help you switch to a better provider or plan. We'll check your current plan, suggest better options, and guide you through the port/new connection process smoothly.",
  },
  {
    q: "Is there a security deposit required?",
    a: "Security deposit requirements vary by provider. Some providers like Jio Fiber may require a refundable deposit, while others don't. We'll inform you of all costs upfront before you make any decision.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24" style={{ background: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Header */}
          <div className="lg:sticky lg:top-28">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
              style={{ background: "rgba(11,87,208,0.08)", border: "1px solid rgba(11,87,208,0.18)" }}
            >
              <HelpCircle size={14} style={{ color: "#0B57D0" }} />
              <span className="text-[#0B57D0] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                FAQ
              </span>
            </div>
            <h2
              className="text-gray-900 mb-4"
              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              Frequently Asked{" "}
              <span style={{ background: "linear-gradient(135deg, #0B57D0, #00C2FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Questions
              </span>
            </h2>
            <p
              className="text-gray-500 leading-relaxed mb-8"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem" }}
            >
              Everything you need to know about getting broadband in Vadodara. Can't find the answer? Just ask us on WhatsApp.
            </p>

            <a
              href="https://wa.me/918799527529"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-white font-semibold text-sm transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #10B981, #059669)",
                boxShadow: "0 8px 24px rgba(16,185,129,0.35)",
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(16,185,129,0.5)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(16,185,129,0.35)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Ask on WhatsApp
            </a>

            {/* Quick stats */}
            <div
              className="mt-10 p-5 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(11,87,208,0.06), rgba(0,194,255,0.06))",
                border: "1px solid rgba(11,87,208,0.12)",
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: "< 2 min", l: "Response Time" },
                  { v: "Same Day", l: "Installation" },
                  { v: "100%", l: "Authorized" },
                  { v: "4+ Brands", l: "To Compare" },
                ].map(({ v, l }) => (
                  <div key={l}>
                    <div className="font-bold text-[#0B57D0]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "1.1rem" }}>{v}</div>
                    <div className="text-gray-400 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-3">
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="rounded-xl px-5 border"
                  style={{
                    background: "#FAFBFF",
                    borderColor: "rgba(0,0,0,0.06)",
                  }}
                >
                  <AccordionTrigger
                    className="text-gray-900 font-medium text-sm py-5 hover:no-underline"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p
                      className="text-gray-500 leading-relaxed text-sm pb-2"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {faq.a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
