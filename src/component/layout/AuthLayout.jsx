// Shared two-column layout for Login, Forgot Password, OTP Verification, and Reset Password
// Props: children
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { BRAND } from "../../data/shared/appData";
import logoImg from "../../assets/dnetworkgrow.png";

export default function AuthLayout({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen lg:h-screen w-full flex overflow-x-hidden lg:overflow-hidden bg-[#f8fafc]">
      {/* Left Branding Panel (48.5% on desktop, hidden below 1024px) */}
      <div className="hidden lg:flex lg:w-[48.5%] relative overflow-hidden bg-gradient-to-br from-[#001d6e] via-[#002f96] to-[#0047e1] flex-col justify-between px-[clamp(28px,3.97vw,52px)] py-[clamp(32px,8.5vh,70px)] text-white">
        {/* Top Logo Card + Headings */}
        <div className="relative z-10 relative left-18">
          <div className="inline-flex items-center justify-center bg-white rounded-[16px] px-6 shadow-lg w-[clamp(280px,30vw,393px)] h-[clamp(68px,11.3vh,93px)]">
            <img
              src={logoImg}
              alt={BRAND.name}
              className="h-full w-full object-contain shrink-0"
            />
          </div>

          <div className="mt-[clamp(28px,5.5vh,56px)]">
            <h1 className="text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.24] text-white whitespace-nowrap">
              {BRAND.authHeadingWhite}
            </h1>
            <h2 className="text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.24] text-secondary whitespace-nowrap">
              {BRAND.authHeadingOrange}
            </h2>
          </div>
        </div>

        {/* Center 3D Growth Illustration */}
        <div className="relative z-10 flex items-center justify-center my-auto pt-2">
          <svg
            viewBox="0 0 380 260"
            className="w-[clamp(240px,27.9vw,365px)] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="80" cy="94" r="21" stroke="#93c5fd" strokeWidth="2" fill="#0036b0" />
            <circle cx="80" cy="89" r="5" stroke="#ffffff" strokeWidth="1.8" />
            <path d="M71 102c0-4 4-6 9-6s9 2 9 6" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

            <line x1="99" y1="85" x2="148" y2="63" stroke="#60a5fa" strokeWidth="2" />
            <circle cx="168" cy="55" r="21" stroke="#93c5fd" strokeWidth="2" fill="#0036b0" />
            <circle cx="168" cy="50" r="5" stroke="#ffffff" strokeWidth="1.8" />
            <path d="M159 63c0-4 4-6 9-6s9 2 9 6" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

            <line x1="187" y1="47" x2="236" y2="30" stroke="#60a5fa" strokeWidth="2" />
            <circle cx="256" cy="24" r="21" stroke="#93c5fd" strokeWidth="2" fill="#0036b0" />
            <circle cx="256" cy="19" r="5" stroke="#ffffff" strokeWidth="1.8" />
            <path d="M247 32c0-4 4-6 9-6s9 2 9 6" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

            <path
              d="M65 158 C 150 138, 225 102, 305 52"
              stroke="#ff8a1f"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path d="M288 46 L314 44 L302 68 Z" fill="#ff8a1f" />

            <polygon points="56,196 80,185 104,196 80,207" fill="#60a5fa" />
            <polygon points="56,196 80,207 80,242 56,231" fill="#1d6ff2" />
            <polygon points="80,207 104,196 104,231 80,242" fill="#0f4ec7" />

            <polygon points="122,172 146,161 170,172 146,183" fill="#60a5fa" />
            <polygon points="122,172 146,183 146,242 122,231" fill="#1d6ff2" />
            <polygon points="146,183 170,172 170,231 146,242" fill="#0f4ec7" />

            <polygon points="188,144 212,133 236,144 212,155" fill="#93c5fd" />
            <polygon points="188,144 212,155 212,242 188,231" fill="#2575f6" />
            <polygon points="212,155 236,144 236,231 212,242" fill="#1255d4" />

            <polygon points="254,108 278,97 302,108 278,119" fill="#bfdbfe" />
            <polygon points="254,108 278,119 278,242 254,231" fill="#3b82f6" />
            <polygon points="278,119 302,108 302,231 278,242" fill="#1d6ff2" />
          </svg>
        </div>

        <svg
          viewBox="0 0 500 90"
          className="absolute bottom-0 left-0 w-full opacity-20 pointer-events-none"
          fill="none"
        >
          <path d="M0 65 Q 160 10 340 55 T 500 35" stroke="#93c5fd" strokeWidth="1.5" />
          <path d="M0 80 Q 180 25 360 70 T 500 50" stroke="#93c5fd" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-[51.5%] flex flex-col items-center justify-center px-6 sm:px-10 bg-[#f8fafc] min-h-screen lg:min-h-0">
        <div className="flex lg:hidden items-center justify-center mb-8">
          <img
            src={logoImg}
            alt={BRAND.name}
            className="h-11 w-auto object-contain shrink-0"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[544px]"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
