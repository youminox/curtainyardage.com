"use client";

import { useEffect } from "react";

interface AdSlotProps {
  slotId?: string;
  format?: "horizontal" | "rectangle" | "in-article";
  className?: string;
}

/**
 * CLS-safe Google AdSense container with fixed minimum height.
 * Set NEXT_PUBLIC_ADSENSE_CLIENT in .env.local when AdSense is active.
 */
export default function AdSlot({
  slotId = "default-slot",
  format = "horizontal",
  className = "",
}: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-1070738569472471";

  useEffect(() => {
    if (!client) return;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {
      // ignore adblock or uninitialized adsbygoogle
    }
  }, [client]);

  const minHeight =
    format === "rectangle" ? "min-h-[250px]" : format === "in-article" ? "min-h-[140px]" : "min-h-[100px]";

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 flex w-full items-center justify-center rounded-2xl border border-dashed border-[#dfd7c8] bg-[#faf7f2]/70 px-4 py-3 text-center ${minHeight} ${className}`}
    >
      {client ? (
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="text-xs font-medium text-stone-400">
          Advertisement · Google AdSense Placement ({format})
        </div>
      )}
    </aside>
  );
}
