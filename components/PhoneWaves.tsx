"use client";

import { useEffect, useState } from "react";
import { WaveCanvas } from "@/components/ui/wave-canvas";

/** The animated teal waves — phones only (below md), so desktop never runs the canvas loop. */
export default function PhoneWaves({ className }: { className?: string }) {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return phone ? <WaveCanvas className={className} /> : null;
}
