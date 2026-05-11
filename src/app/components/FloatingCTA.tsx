import React, { useState, useEffect } from "react";
import { Phone } from "lucide-react";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918799527529"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-4 z-[9999] flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          boxShadow: "0 8px 28px rgba(37,211,102,0.45)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <svg
  width="28"
  height="28"
  viewBox="0 0 24 24"
  fill="white"
>
  <path d="M20.52 3.48A11.8 11.8 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.46-1.69a11.9 11.9 0 005.59 1.42h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.17-1.24-6.15-3.43-8.36zM12.07 21.3h-.01a9.4 9.4 0 01-4.78-1.31l-.34-.2-3.83 1 1.02-3.73-.22-.38a9.38 9.38 0 01-1.44-5c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 012.76 6.67c0 5.2-4.24 9.44-9.44 9.44zm5.18-7.08c-.28-.14-1.65-.81-1.9-.9-.26-.09-.45-.14-.64.14-.19.28-.73.9-.89 1.08-.16.19-.33.21-.61.07-.28-.14-1.18-.44-2.25-1.4-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.17.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.55-.88-2.13-.23-.55-.47-.47-.64-.48h-.55c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34 0 1.38 1 2.71 1.14 2.9.14.19 1.97 3 4.77 4.2.67.29 1.19.46 1.6.58.67.21 1.28.18 1.76.11.54-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.54-.33z" />
</svg>
      </a>

      {/* Phone Floating Button */}
      <a
        href="tel:8799527529"
        className="fixed bottom-6 right-4 z-[9999] flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #0B57D0, #2563EB)",
          boxShadow: "0 8px 28px rgba(37,99,235,0.45)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <Phone size={22} color="white" />
      </a>
    </>
  );
}