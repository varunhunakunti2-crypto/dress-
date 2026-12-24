/* From Uiverse.io by mobinkakei - https://uiverse.io/mobinkakei/grumpy-turtle-41
   MIT License, Copyright (c) mobinkakei (Mobeen) */
"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderProps {
  onDone?: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let minElapsed = false;
    let pageLoaded = document.readyState === "complete";

    const finish = () => {
      setVisible(false);
      document.body.style.overflow = prevOverflow;
      onDone?.();
    };

    const tryHide = () => {
      if (minElapsed && pageLoaded) finish();
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryHide();
    }, 2000);

    const maxTimer = window.setTimeout(finish, 3500);

    const onLoad = () => {
      pageLoaded = true;
      tryHide();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#18181b]"
        >
          <div className="uiverse-preloader">
            <div className="uiverse-preloader__circle" />
            <div className="uiverse-preloader__circle" />
            <div className="uiverse-preloader__circle" />
            <div className="uiverse-preloader__circle" />
            <div className="uiverse-preloader__shadow" />
            <div className="uiverse-preloader__shadow" />
            <div className="uiverse-preloader__shadow" />
            <div className="uiverse-preloader__shadow" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
