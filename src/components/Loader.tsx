"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const PRELOAD_IMAGE = "/jcitl_office.png";

export function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Hold scrolling while the loader is on screen.
    document.body.style.overflow = "hidden";

    let done = false;
    let safety = 0;

    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(safety);
      setProgress(100);
      // Hold on 100% for a beat so it's actually seen.
      window.setTimeout(() => setLoading(false), 400);
    };

    // Ramp the bar toward 90% while the hero image downloads.
    const ramp = window.setInterval(() => {
      setProgress((p) => (done || p >= 90 ? p : p + 6));
    }, 80);

    const img = new window.Image();
    img.onload = finish;
    img.onerror = finish;
    img.src = PRELOAD_IMAGE;

    // Safety net so a stalled network can't trap the user.
    safety = window.setTimeout(finish, 6000);

    return () => {
      window.clearInterval(ramp);
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    document.body.style.overflow = "";
    // Scrollable again — let ScrollTrigger re-measure.
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <motion.div
            className="flex w-60 max-w-[70vw] flex-col items-center gap-7"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/logo/white_logo.png"
              alt="JCiTL"
              width={1000}
              height={1000}
              priority
              className="h-24 w-auto"
            />

            <div className="w-full">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full origin-left bg-accent transition-transform duration-200 ease-out"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-fg-faint">
                <span>Loading</span>
                <span className="tabular-nums text-fg-muted">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
