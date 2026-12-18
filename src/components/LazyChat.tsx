"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The chat widget's code loads only once the page is idle, so it never slows the first load.
const ChatLauncher = dynamic(() => import("./ChatLauncher").then((m) => m.ChatLauncher), { ssr: false });

export function LazyChat() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const start = () => idle(() => setReady(true));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return ready ? <ChatLauncher /> : null;
}
