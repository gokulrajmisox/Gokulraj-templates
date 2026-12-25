import React from "react";
import type { TotalPriceUpfrontProps } from "./types";
import { formatMoney } from "./helpers";
import "./ecommerce.css";

/**
 * TotalPriceUpfront — reveals subtotal, shipping, tax, fees, and final total before checkout.
 * Numbers are right-aligned with tabular-nums so digits line up cleanly.
 */
export function TotalPriceUpfront({
  subtotal,
  shipping,
  shippingLabel = "Estimated shipping",
  tax = 0,
  fees = [],
  discount,
  currency = "INR",
  locale = "en-IN",
  estimateNote = "Includes estimated delivery and applicable taxes. No surprises at payment.",
  className = "",
}: TotalPriceUpfrontProps) {
  const feesSum = fees.reduce((acc, f) => acc + f.amount, 0);
  const discountAmount = discount ? Math.abs(discount.amount) : 0;
  const total = Math.max(0, subtotal + shipping + tax + feesSum - discountAmount);

  return (
    <section
      className={`gk-ec-scope gk-ec-price-box ${className}`}
      aria-label="Order price summary"
    >
      <ul className="gk-ec-price-rows">
        <li className="gk-ec-price-row">
          <span>Subtotal</span>
          <span>{formatMoney(subtotal, currency, locale)}</span>
        </li>
        <li className="gk-ec-price-row">
          <span>{shippingLabel}</span>
          <span>
            {shipping === 0 ? "Free" : formatMoney(shipping, currency, locale)}
          </span>
        </li>
        {tax > 0 ? (
          <li className="gk-ec-price-row">
            <span>Estimated tax</span>
            <span>{formatMoney(tax, currency, locale)}</span>
          </li>
        ) : null}
        {fees.map((fee) => (
          <li key={fee.label} className="gk-ec-price-row">
            <span>
              {fee.label}
              {fee.note ? ` (${fee.note})` : ""}
            </span>
            <span>{formatMoney(fee.amount, currency, locale)}</span>
          </li>
        ))}
        {discount ? (
          <li className="gk-ec-price-row is-discount">
            <span>{discount.label}</span>
            <span>-{formatMoney(discountAmount, currency, locale)}</span>
          </li>
        ) : null}
      </ul>

      <div className="gk-ec-price-total">
        <span>Total</span>
        <span className="gk-ec-nums">{formatMoney(total, currency, locale)}</span>
      </div>
      {estimateNote ? <p className="gk-ec-price-note">{estimateNote}</p> : null}
    </section>
  );
}
