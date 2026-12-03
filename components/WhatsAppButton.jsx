import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "8801958623844";
const SHOW_AFTER = 120; // px scrolled

export default function WhatsAppButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .wa-btn {
          position: fixed; right: 20px; bottom: 20px; z-index: 9999;
          width: 56px; height: 56px; border-radius: 50%;
          background: #25D366; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,.25);
          opacity: 0; transform: scale(0); pointer-events: none;
          transition: opacity .2s, transform .2s;
        }
        .wa-btn.show {
          opacity: 1; pointer-events: auto;
          animation: wa-bounce .8s ease forwards;
        }
        @keyframes wa-bounce {
          0%   { transform: translateY(100px) scale(.5); }
          40%  { transform: translateY(-25px) scale(1.05); }
          60%  { transform: translateY(8px) scale(1); }
          80%  { transform: translateY(-8px); }
          100% { transform: translateY(0) scale(1); }
        }
        @media (max-width: 767px) { .wa-btn { right: 14px; bottom: 14px; } }
      `}</style>
      <a
        className={`wa-btn${show ? " show" : ""}`}
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello!",
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg width="30" height="30" viewBox="0 0 32 32" fill="#fff">
          <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8c1.9 1 4 1.6 6.2 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.8c-2 0-3.900-.5-5.600-1.500l-.4-.2-4 1 1.100-3.900-.3-.4C5.800 20 5.200 18 5.200 16 5.200 9.900 10.100 5 16.100 5S27 9.900 27 16s-4.900 10.800-11 10.800zm6-8.100c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.200-.2-.3 0-.5.100-.7l.5-.6c.1-.2.200-.3.300-.5.100-.2 0-.4 0-.6l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.200-1.200 2.900s1.200 3.400 1.400 3.600c.2.200 2.400 3.700 5.900 5.200 2.100.9 2.900 1 3.900.800.600-.1 1.900-.8 2.200-1.500.3-.8.3-1.400.2-1.500-.1-.2-.3-.3-.6-.4z" />
        </svg>
      </a>
    </>
  );
}
