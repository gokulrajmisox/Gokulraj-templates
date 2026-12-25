import React from "react";
import type { RecentlyViewedProps } from "./types";
import { formatMoney } from "./helpers";
import "./ecommerce.css";

/**
 * RecentlyViewed — horizontal rail applying Closure (Module 8A):
 * the next card visibly peeks (~32%) at the right edge so users naturally know more items exist.
 */
export function RecentlyViewed({
  title = "Recently viewed",
  items,
  currency = "INR",
  locale = "en-IN",
  onSelect,
  className = "",
}: RecentlyViewedProps) {
  if (!items.length) return null;

  return (
    <section
      className={`gk-ec-scope ${className}`}
      aria-label={title}
    >
      <div className="gk-ec-rv-head">
        <h3>{title}</h3>
      </div>

      <div className="gk-ec-rv-track" role="list">
        {items.map((item) => {
          const body = (
            <>
              <div className="gk-ec-rv-thumb">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    width={320}
                    height={400}
                    loading="lazy"
                  />
                ) : (
                  <span>{item.title}</span>
                )}
              </div>
              <span className="gk-ec-rv-title">{item.title}</span>
              <span className="gk-ec-rv-price">
                {formatMoney(item.price, currency, locale)}
                {item.meta ? ` · ${item.meta}` : ""}
              </span>
            </>
          );

          return item.href && !onSelect ? (
            <a
              key={item.id}
              href={item.href}
              className="gk-ec-rv-card"
              role="listitem"
            >
              {body}
            </a>
          ) : (
            <button
              key={item.id}
              type="button"
              className="gk-ec-rv-card"
              role="listitem"
              onClick={() => onSelect?.(item)}
            >
              {body}
            </button>
          );
        })}
      </div>
    </section>
  );
}
