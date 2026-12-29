// LoginBrand: Left maroon panel of the Login page (logo, tagline, key points).
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import DynamicIcon from "../reusableComponent/DynamicIcon";
import { StaggerContainer, StaggerItem } from "../reusableComponent/MotionWrapper";
import { adminInfo, STORAGE_KEYS } from "../../data/commonData/CommonData";

const LoginBrand = () => {
  const shouldReduceMotion = useReducedMotion();
  const [logoPath, setLogoPath] = useState(
    () => localStorage.getItem(STORAGE_KEYS.logo) || adminInfo.logoPath
  );

  useEffect(() => {
    const updateLogo = () => setLogoPath(localStorage.getItem(STORAGE_KEYS.logo) || adminInfo.logoPath);
    window.addEventListener("redutech-logo-updated", updateLogo);
    window.addEventListener("storage", updateLogo);
    return () => {
      window.removeEventListener("redutech-logo-updated", updateLogo);
      window.removeEventListener("storage", updateLogo);
    };
  }, []);

  return (
  <div className="login-brand relative flex h-16 flex-col justify-center overflow-hidden bg-primary px-3 py-2 text-white sm:h-20 sm:px-8 lg:h-full lg:px-12 lg:py-12">
    <motion.div
      animate={shouldReduceMotion ? undefined : { y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full border border-white/15 bg-white/10 shadow-2xl shadow-secondary/20 backdrop-blur-sm sm:h-96 sm:w-96"
    />
    <motion.div
      animate={shouldReduceMotion ? undefined : { rotate: [0, 12, 0], y: [0, 8, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -left-12 -top-20 h-48 w-48 rotate-12 rounded-[2rem] border border-white/15 bg-white/5 blur-[1px] sm:h-64 sm:w-64"
    />

    <div className="relative z-10 mx-auto w-full max-w-md">
      <div className="flex items-center justify-center gap-3 lg:flex-col lg:items-start lg:gap-0">
        <img
          src={logoPath}
          alt="REDUTECH"
          className="h-10 w-10 shrink-0 rounded-xl border border-white/50 bg-white p-1 object-contain shadow-xl shadow-secondary/20 sm:h-12 sm:w-12 lg:mb-6 lg:h-24 lg:w-24"
        />
        <h1 className="text-base font-bold leading-tight sm:text-lg lg:text-3xl">
          REDUTECH Admin Panel
        </h1>
      </div>
      <p className="login-brand-copy mt-3 hidden leading-relaxed text-white/85 lg:block">
        Protecting Personal Data. Empowering Professionals. Building Trusted Businesses.
      </p>

      <StaggerContainer className="login-brand-features mt-10 hidden space-y-4 lg:block">
        <StaggerItem>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <DynamicIcon name="Briefcase" className="w-5 h-5" />
            </div>
            <p className="text-sm text-white/90">Manage corporate services &amp; programmes</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <DynamicIcon name="MessageSquare" className="w-5 h-5" />
            </div>
            <p className="text-sm text-white/90">Track enquiries, registrations &amp; subscribers</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <DynamicIcon name="Settings" className="w-5 h-5" />
            </div>
            <p className="text-sm text-white/90">Control website settings and legal pages</p>
          </div>
        </StaggerItem>
      </StaggerContainer>
    </div>
  </div>
  );
};

export default LoginBrand;
