import Stripe from "stripe";
import { brand, type CurrencyCode } from "@/config/brand";
import type { Workspace } from "./types";

export type CheckoutInput = {
  workspace: Workspace;
  interval: "monthly" | "annual";
  currency: CurrencyCode;
  successUrl: string;
  cancelUrl: string;
  taxId?: string;
  vatId?: string;
  billingCountry?: string;
  billingName?: string;
};

export function stripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function priceFor(interval: "monthly" | "annual", currency: CurrencyCode) {
  if (interval === "annual") {
    return {
      displayMonthly: brand.pricing.annualMonthly[currency],
      chargeAmount: brand.pricing.annualTotal[currency],
      intervalLabel: "year",
    };
  }
  return {
    displayMonthly: brand.pricing.monthly[currency],
    chargeAmount: brand.pricing.monthly[currency],
    intervalLabel: "month",
  };
}

export function buildCheckoutMetadata(input: CheckoutInput) {
  return {
    workspaceId: input.workspace.id,
    plan: input.interval === "annual" ? "growth_annual" : "growth_monthly",
    currency: input.currency,
    taxId: input.taxId || input.workspace.tax_id || "",
    vatId: input.vatId || input.workspace.vat_id || "",
    billingCountry: input.billingCountry || input.workspace.billing_country || "",
    billingName: input.billingName || input.workspace.billing_name || "",
    merchantOfRecordReady: "true",
    stripeTaxReady: process.env.STRIPE_TAX_ENABLED === "true" ? "true" : "pending",
    product: brand.name,
  };
}

export async function createCheckoutSession(input: CheckoutInput) {
  const price = priceFor(input.interval, input.currency);
  const metadata = buildCheckoutMetadata(input);

  if (!stripeConfigured()) {
    return {
      mode: "demo" as const,
      url: `${input.successUrl}${input.successUrl.includes("?") ? "&" : "?"}demo_upgrade=1&interval=${input.interval}&currency=${input.currency}`,
      metadata,
      amount: price.chargeAmount,
      currency: input.currency,
    };
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const taxEnabled = process.env.STRIPE_TAX_ENABLED === "true";
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    currency: input.currency.toLowerCase(),
    billing_address_collection: "required",
    tax_id_collection: { enabled: true },
    automatic_tax: taxEnabled ? { enabled: true } : undefined,
    customer_email: undefined,
    metadata,
    subscription_data: { metadata },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: input.currency.toLowerCase(),
          unit_amount: Math.round(price.chargeAmount * 100),
          recurring: { interval: input.interval === "annual" ? "year" : "month" },
          product_data: {
            name: `${brand.name} ${brand.pricing.planName}`,
            description: brand.tagline,
          },
        },
      },
    ],
  });

  return {
    mode: "stripe" as const,
    url: session.url,
    id: session.id,
    metadata,
    amount: price.chargeAmount,
    currency: input.currency,
  };
}

export async function createBillingPortal(customerId: string, returnUrl: string) {
  if (!stripeConfigured()) {
    return { mode: "demo" as const, url: returnUrl };
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const portal = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  return { mode: "stripe" as const, url: portal.url };
}
