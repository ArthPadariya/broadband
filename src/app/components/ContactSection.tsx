import React, { useState } from "react";
import { Phone, Mail, MessageCircle, MapPin, Send, CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", area: "", provider: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi! I'm interested in getting a broadband connection.\n\nName: ${form.name}\nPhone: ${form.phone}\nArea: ${form.area}\nPreferred Provider: ${form.provider}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/918799527529?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: "12px 16px",
    color: "white",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden" style={{ background: "#0B1120" }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.3)" }}
          >
            <Phone size={14} className="text-[#00C2FF]" />
            <span className="text-[#00C2FF] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
              Get In Touch
            </span>
          </div>
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 4vw, 2.75rem)" }}
          >
            Ready to Get{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #00C2FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Connected?
            </span>
          </h2>
          <p
            className="text-white/50 max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Tell us your requirements and we'll recommend the best plan for your location and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start max-w-6xl mx-auto">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Call Card */}
            <a
              href="tel:8799527529"
              className="group flex items-center gap-4 p-5 rounded-2xl transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(11,87,208,0.4)";
                (e.currentTarget as HTMLElement).style.background = "rgba(11,87,208,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(11,87,208,0.2)", border: "1px solid rgba(11,87,208,0.3)" }}
              >
                <Phone size={20} style={{ color: "#00C2FF" }} />
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Call Us Directly</div>
                <div className="text-white font-bold" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "1.1rem" }}>+91 87995 27529</div>
                <div className="text-[#10B981] text-xs mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>Available 9AM - 9PM</div>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/918799527529"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl transition-all duration-300"
              style={{
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.2)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(16,185,129,0.45)";
                (e.currentTarget as HTMLElement).style.background = "rgba(16,185,129,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(16,185,129,0.2)";
                (e.currentTarget as HTMLElement).style.background = "rgba(16,185,129,0.08)";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(16,185,129,0.2)" }}
              >
                <MessageCircle size={20} style={{ color: "#10B981" }} />
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>WhatsApp Us</div>
                <div className="text-white font-bold" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "1.05rem" }}>Chat Instantly</div>
                <div className="text-[#10B981] text-xs mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>Get reply in &lt; 2 minutes</div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:broadbandvadodaracity@gmail.com"
              className="group flex items-center gap-4 p-5 rounded-2xl transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(37,99,235,0.35)";
                (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.25)" }}
              >
                <Mail size={20} style={{ color: "#2563EB" }} />
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Email Us</div>
                <div className="text-white font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>broadbandvadodaracity</div>
                <div className="text-white/50 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>@gmail.com</div>
              </div>
            </a>

            {/* Location */}
            <div
              className="flex items-center gap-4 p-5 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(245,158,11,0.15)" }}
              >
                <MapPin size={20} style={{ color: "#F59E0B" }} />
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Location</div>
                <div className="text-white font-semibold text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>Vadodara, Gujarat</div>
                <div className="text-white/40 text-xs mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>broadbandvadodaracity.com</div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="lg:col-span-3 rounded-2xl p-8"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <h3
              className="text-white font-bold mb-6"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: "1.2rem" }}
            >
              Send an Inquiry
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <div className="w-16 h-16 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-[#10B981]" />
                </div>
                <div className="text-white font-semibold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Opening WhatsApp...
                </div>
                <div className="text-white/50 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Your inquiry has been prepared. Complete it on WhatsApp for the fastest response.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Rajesh Patel"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(37,99,235,0.5)"; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(37,99,235,0.5)"; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Your Area
                    </label>
                    <input
                      type="text"
                      placeholder="Alkapuri, Gotri, etc."
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(37,99,235,0.5)"; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Preferred Provider
                    </label>
                    <select
                      value={form.provider}
                      onChange={(e) => setForm({ ...form, provider: e.target.value })}
                      style={{ ...inputStyle, appearance: "none" }}
                      onFocus={(e) => { (e.target as HTMLSelectElement).style.borderColor = "rgba(37,99,235,0.5)"; }}
                      onBlur={(e) => { (e.target as HTMLSelectElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
                    >
                      <option value="" style={{ background: "#111827" }}>Not sure yet</option>
                      <option value="Jio Fiber" style={{ background: "#111827" }}>Jio Fiber</option>
                      <option value="Airtel Xstream" style={{ background: "#111827" }}>Airtel Xstream</option>
                      <option value="GTPL" style={{ background: "#111827" }}>GTPL</option>
                      <option value="You Broadband" style={{ background: "#111827" }}>You Broadband</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your requirements — usage type, speed needed, budget, etc."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
                    onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(37,99,235,0.5)"; }}
                    onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2.5 py-4 rounded-xl text-white font-semibold transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #0B57D0, #2563EB)",
                    boxShadow: "0 8px 24px rgba(37,99,235,0.35)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.95rem",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(37,99,235,0.55)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(37,99,235,0.35)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  <Send size={16} />
                  Send via WhatsApp
                </button>

                <p
                  className="text-white/30 text-xs text-center"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Your inquiry will be sent via WhatsApp for the fastest response. We typically reply within 2 minutes.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}