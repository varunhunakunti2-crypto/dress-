/* From Uiverse.io by mobinkakei - https://uiverse.io/mobinkakei/grumpy-turtle-41
   MIT License, Copyright (c) mobinkakei (Mobeen) */
"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    let minElapsed = false;
    let pageLoaded = document.readyState === "complete";

    const tryHide = () => {
      if (minElapsed && pageLoaded) setVisible(false);
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryHide();
    }, 900);

    const maxTimer = window.setTimeout(() => setVisible(false), 2400);

    const onLoad = () => {
      pageLoaded = true;
      tryHide();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
