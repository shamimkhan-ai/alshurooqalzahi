"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image wrapper that degrades gracefully to a branded placeholder when
 * the photograph has not yet been supplied (missing file / load error).
 */
export function SmartImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("img-placeholder flex items-end p-4 text-[10px] uppercase tracking-widest text-white/40", className)}
      >
        <span>Image: {alt}</span>
      </div>
    );
  }
  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
