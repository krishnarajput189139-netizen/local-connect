import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = { title: "FAQ" };

const faqGroups = [
  {
    title: "Ordering & delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Most products ship within 2–4 business days since they're made or packed locally by the seller. Exact estimates are shown on each product page before you order.",
      },
      {
        q: "Can I track my order?",
        a: "Yes. Once your order is confirmed, you can track its status anytime from your Orders page in the customer dashboard.",
      },
      {
        q: "What if I need to cancel or return an item?",
        a: "Most listings support a 7-day return window from delivery. You can request a cancellation or return from the order details page, or message the seller directly.",
      },
    ],
  },
  {
    title: "Payments",
    items: [
      {
        q: "What payment methods are supported?",
        a: "You can pay via UPI, debit/credit card, or cash on delivery for eligible orders, at checkout.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes. Payments are processed securely and Local Connect never stores your full card details.",
      },
    ],
  },
  {
    title: "Selling on Local Connect",
    items: [
      {
        q: "How do I become a seller?",
        a: "Sign up and choose the Artisan or Business account type. You'll be guided through a short verification process before your listings go live.",
      },
      {
        q: "What commission does Local Connect charge?",
        a: "Commission varies by category and is shown transparently on your seller dashboard before you list an item. See our Help Center for a full breakdown.",
      },
      {
        q: "How quickly do I get paid?",
        a: "Payouts are processed weekly to your linked bank account once an order is marked delivered.",
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        q: "I forgot my password. What do I do?",
        a: "Use the \"Forgot password\" link on the login page to receive a reset link by email.",
      },
      {
        q: "Can I have both a customer and a seller account?",
        a: "Each account is tied to one role at signup. If you'd like to sell as well, contact support and we'll help you set up a seller profile.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="container py-14 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Frequently asked questions</h1>
        <p className="mt-3 text-muted-foreground">
          Can't find what you're looking for?{" "}
          <Link href="/contact" className="text-primary hover:underline">Contact our team</Link> directly.
        </p>
      </div>

      <div className="mt-10 space-y-10 max-w-3xl">
        {faqGroups.map((group) => (
          <section key={group.title}>
            <h2 className="text-lg font-semibold mb-3">{group.title}</h2>
            <div className="divide-y divide-border rounded-2xl border border-border">
              {group.items.map((item) => (
                <details key={item.q} className="group p-4 sm:p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                    {item.q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
