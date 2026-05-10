import { useState } from "react";
import { motion } from "motion/react";
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle,
  MapPin,
  Globe,
} from "lucide-react";

const areas = ["Alkapuri", "Gotri", "Waghodia", "Manjalpur", "Karelibaug", "Other"];
const providerOptions = ["Jio Fiber", "Airtel Xstream", "GTPL", "You Broadband", "Not Sure"];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    provider: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0B1120 0%, #0F172A 100%)",
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.4), transparent)" }}
        />
        <div
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,194,255,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.25)",
            }}
          >
            <Phone size={13} style={{ color: "#00C2FF" }} />
            <span style={{ fontSize: "13px", color: "#00C2FF", fontWeight: 600 }}>
              Get In Touch
            </span>
          </div>
          <h2
            className="text-white"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Get Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00C2FF, #2563EB)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Connection Today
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
            Reach out via phone, WhatsApp, or fill in the form. We'll get back to you within minutes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Contact Info - Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Quick Contact Card */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h3
                className="text-white mb-5"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}
              >
                Quick Contact
              </h3>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href="tel:8799527529"
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(37,99,235,0.15)",
                      border: "1px solid rgba(37,99,235,0.3)",
                    }}
                  >
                    <Phone size={16} style={{ color: "#00C2FF" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#475569", fontWeight: 500 }}>Call Us</p>
                    <p
                      className="text-white group-hover:text-[#00C2FF] transition-colors"
                      style={{ fontSize: "16px", fontWeight: 700 }}
                    >
                      +91 8799527529
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:broadbandvadodaracity@gmail.com"
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(16,185,129,0.15)",
                      border: "1px solid rgba(16,185,129,0.3)",
                    }}
                  >
                    <Mail size={16} style={{ color: "#10B981" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#475569", fontWeight: 500 }}>Email</p>
                    <p
                      className="group-hover:text-[#10B981] transition-colors"
                      style={{ fontSize: "13px", fontWeight: 600, color: "#CBD5E1", wordBreak: "break-all" }}
                    >
                      broadbandvadodaracity@gmail.com
                    </p>
                  </div>
                </a>

                {/* Website */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(139,92,246,0.15)",
                      border: "1px solid rgba(139,92,246,0.3)",
                    }}
                  >
                    <Globe size={16} style={{ color: "#8B5CF6" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#475569", fontWeight: 500 }}>Website</p>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#CBD5E1" }}>
                      broadbandvadodaracity.com
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(245,158,11,0.15)",
                      border: "1px solid rgba(245,158,11,0.3)",
                    }}
                  >
                    <MapPin size={16} style={{ color: "#F59E0B" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#475569", fontWeight: 500 }}>Location</p>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#CBD5E1" }}>
                      Vadodara, Gujarat, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/918799527529?text=Hello!%20I'm%20interested%20in%20a%20broadband%20connection%20in%20Vadodara.%20Please%20help%20me%20choose%20a%20plan."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-2xl w-full transition-all duration-200 hover:opacity-90 hover:scale-[1.01]"
              style={{
                background: "linear-gradient(135deg, #25D36615, #128C7E15)",
                border: "1px solid rgba(37,211,102,0.3)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#25D366" }}
              >
                <MessageCircle size={18} className="text-white" />
              </div>
              <div className="flex-1">
                <p
                  className="text-white"
                  style={{ fontSize: "14px", fontWeight: 700 }}
                >
                  Chat on WhatsApp
                </p>
                <p style={{ fontSize: "12px", color: "#64748B" }}>
                  Fastest response · Usually within minutes
                </p>
              </div>
              <div style={{ color: "#25D366", fontSize: "18px" }}>→</div>
            </a>

            {/* Call CTA */}
            <a
              href="tel:8799527529"
              className="flex items-center gap-3 p-4 rounded-2xl w-full transition-all duration-200 hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(0,194,255,0.08))",
                border: "1px solid rgba(37,99,235,0.25)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #2563EB, #0B57D0)" }}
              >
                <Phone size={18} className="text-white" />
              </div>
              <div className="flex-1">
                <p
                  className="text-white"
                  style={{ fontSize: "14px", fontWeight: 700 }}
                >
                  Call Us Now
                </p>
                <p style={{ fontSize: "12px", color: "#64748B" }}>
                  Mon–Sat · 9 AM to 8 PM
                </p>
              </div>
              <div style={{ color: "#2563EB", fontSize: "18px" }}>→</div>
            </a>
          </motion.div>

          {/* Contact Form - Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div
              className="p-7 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {!submitted ? (
                <>
                  <h3
                    className="text-white mb-6"
                    style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 700 }}
                  >
                    Request a Connection
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label
                          style={{ fontSize: "13px", color: "#94A3B8", fontWeight: 500, marginBottom: "6px", display: "block" }}
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rahul Mehta"
                          className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-600 transition-all duration-200 focus:outline-none"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            fontSize: "14px",
                          }}
                          onFocus={(e) => {
                            e.currentTarget.style.border = "1px solid rgba(37,99,235,0.5)";
                            e.currentTarget.style.background = "rgba(37,99,235,0.08)";
                          }}
                          onBlur={(e) => {
                            e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                            e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                          }}
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          style={{ fontSize: "13px", color: "#94A3B8", fontWeight: 500, marginBottom: "6px", display: "block" }}
                        >
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXXXXXXX"
                          className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-600 transition-all duration-200 focus:outline-none"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            fontSize: "14px",
                          }}
                          onFocus={(e) => {
                            e.currentTarget.style.border = "1px solid rgba(37,99,235,0.5)";
                            e.currentTarget.style.background = "rgba(37,99,235,0.08)";
                          }}
                          onBlur={(e) => {
                            e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                            e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Area */}
                      <div>
                        <label
                          style={{ fontSize: "13px", color: "#94A3B8", fontWeight: 500, marginBottom: "6px", display: "block" }}
                        >
                          Your Area
                        </label>
                        <select
                          name="area"
                          value={formData.area}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-white transition-all duration-200 focus:outline-none"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            fontSize: "14px",
                            color: formData.area ? "white" : "#4B5563",
                          }}
                        >
                          <option value="" style={{ background: "#0F172A" }}>Select area</option>
                          {areas.map((a) => (
                            <option key={a} value={a} style={{ background: "#0F172A" }}>{a}</option>
                          ))}
                        </select>
                      </div>

                      {/* Provider */}
                      <div>
                        <label
                          style={{ fontSize: "13px", color: "#94A3B8", fontWeight: 500, marginBottom: "6px", display: "block" }}
                        >
                          Interested In
                        </label>
                        <select
                          name="provider"
                          value={formData.provider}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-white transition-all duration-200 focus:outline-none"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            fontSize: "14px",
                            color: formData.provider ? "white" : "#4B5563",
                          }}
                        >
                          <option value="" style={{ background: "#0F172A" }}>Select provider</option>
                          {providerOptions.map((p) => (
                            <option key={p} value={p} style={{ background: "#0F172A" }}>{p}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        style={{ fontSize: "13px", color: "#94A3B8", fontWeight: 500, marginBottom: "6px", display: "block" }}
                      >
                        Message (optional)
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements — speed, OTT needs, budget..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-600 transition-all duration-200 focus:outline-none resize-none"
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          fontSize: "14px",
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.border = "1px solid rgba(37,99,235,0.5)";
                          e.currentTarget.style.background = "rgba(37,99,235,0.08)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                          e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                        }}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white transition-all duration-200 hover:opacity-90 disabled:opacity-70"
                      style={{
                        background: "linear-gradient(135deg, #2563EB, #0B57D0)",
                        boxShadow: "0 8px 25px rgba(37,99,235,0.35)",
                        fontSize: "15px",
                        fontWeight: 600,
                      }}
                    >
                      {loading ? (
                        <>
                          <div
                            className="w-4 h-4 rounded-full border-2 border-white border-t-transparent"
                            style={{ animation: "spin 0.8s linear infinite" }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Inquiry
                        </>
                      )}
                    </button>

                    <p
                      className="text-center"
                      style={{ fontSize: "12px", color: "#475569" }}
                    >
                      By submitting, you agree to be contacted. We respect your privacy.
                    </p>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{
                      background: "rgba(16,185,129,0.15)",
                      border: "1px solid rgba(16,185,129,0.3)",
                    }}
                  >
                    <CheckCircle size={30} style={{ color: "#10B981" }} />
                  </div>
                  <h3
                    className="text-white mb-2"
                    style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 700 }}
                  >
                    Request Received!
                  </h3>
                  <p style={{ fontSize: "15px", color: "#64748B", maxWidth: "360px" }}>
                    Thanks {formData.name}! We'll contact you at <span className="text-white font-semibold">{formData.phone}</span> within minutes to help you get connected.
                  </p>
                  <a
                    href="https://wa.me/918799527529?text=Hello!%20I%20just%20filled%20the%20inquiry%20form.%20My%20name%20is%20and%20I'm%20interested%20in%20broadband%20in%20Vadodara."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center gap-2 px-6 py-3 rounded-xl text-white"
                    style={{
                      background: "linear-gradient(135deg, #25D366, #128C7E)",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    <MessageCircle size={15} />
                    Also Chat on WhatsApp
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
