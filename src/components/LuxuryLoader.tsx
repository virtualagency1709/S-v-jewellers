"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function LuxuryLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("sv_loader_seen");
    if (seen) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("sv_loader_seen", "1");
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#11171F]"
        >
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 border border-[#D4B483]/60 shadow-[0_0_50px_rgba(212,180,131,0.3)] overflow-hidden bg-[#1B2430]">
              <Image
                src="/images/sv-logo.jpg"
                alt="S. V. Jewellers Emblem"
                fill
                className="object-cover rounded-full"
                priority
              />
            </div>
            <p className="mt-5 font-heading tracking-[0.35em] text-sm sm:text-base gold-gradient-text uppercase">
              S. V. JEWELLERS
            </p>
            <p className="mt-1 font-script italic text-[#A9B1BD] text-sm">
              Customise Premium Jewellery As Per Your Choice
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
