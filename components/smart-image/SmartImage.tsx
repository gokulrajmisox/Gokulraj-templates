"use client";

/**
 * Gokulraj Templates — SmartImage Component
 *
 * Always prefers the user's original image (`src`). If `src` is absent or fails to load,
 * falls back cleanly through `fallbackSrc` and finally a neutral inline SVG placeholder
 * (never renders broken image icons or empty layout jumps).
 *
 * Supports optional photographer attribution caption when displaying externally sourced photography.
 *
 * Origin: Original MIT implementation
 */

import React, { useState } from "react";
import { createNeutralPlaceholder, type ImageMetadata } from "../image-fallback/engine";

export interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  fallbackSrc?: string | null;
  placeholderLabel?: string;
  aspectRatio?: string;
  priority?: boolean;
  metadata?: Pick<ImageMetadata, "attributionText" | "sourcePage" | "attributionRequired">;
  showAttribution?: boolean;
}

export function SmartImage({
  src,
  fallbackSrc,
  placeholderLabel = "Image unavailable",
  aspectRatio = "16 / 10",
  priority = false,
  alt = "",
  metadata,
  showAttribution = false,
  className = "",
  style,
  ...rest
}: SmartImageProps) {
  const [stage, setStage] = useState<"primary" | "fallback" | "placeholder">(
    src ? "primary" : fallbackSrc ? "fallback" : "placeholder"
  );

  const resolvedSrc =
    stage === "primary" && src
      ? src
      : stage === "fallback" && fallbackSrc
      ? fallbackSrc
      : createNeutralPlaceholder(placeholderLabel);

  const handleError = () => {
    if (stage === "primary" && fallbackSrc) setStage("fallback");
    else setStage("placeholder");
  };

  return (
    <figure className={className} style={{ margin: 0, width: "100%" }}>
      <img
        {...rest}
        src={resolvedSrc}
        alt={alt}
        loading={rest.loading || (priority ? "eager" : "lazy")}
        decoding={rest.decoding || (priority ? "sync" : "async")}
        fetchPriority={rest.fetchPriority || (priority ? "high" : undefined)}
        onError={handleError}
        style={{
          width: "100%",
          aspectRatio,
          objectFit: "cover",
          display: "block",
          background: "#ece9e1",
          ...style,
        }}
      />
      {showAttribution && metadata?.attributionRequired && metadata.attributionText && (
        <figcaption style={{ marginTop: "0.35rem", fontSize: "0.75rem", color: "#5a5750" }}>
          {metadata.sourcePage ? (
            <a href={metadata.sourcePage} target="_blank" rel="noreferrer" style={{ color: "inherit" }}>
              {metadata.attributionText}
            </a>
          ) : (
            metadata.attributionText
          )}
        </figcaption>
      )}
    </figure>
  );
}

export default SmartImage;
