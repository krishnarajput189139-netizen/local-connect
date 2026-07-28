import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Terms of Service" };

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "By creating an account or using Local Connect, you agree to be bound by these Terms of Service and our Privacy Policy.",
  },
  {
    title: "2. Accounts",
    body: "You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account.",
  },
  {
    title: "3. Sellers & listings",
    body: "Artisans and businesses are responsible for the accuracy of their listings, including pricing, availability, and descriptions. Local Connect may remove listings that violate our seller guidelines.",
  },
  {
    title: "4. Orders & payments",
    body: "When you place an order, you agree to pay the listed price plus any applicable shipping and taxes. Payments are processed through our secure payment partners.",
  },
  {
    title: "5. Cancellations & returns",
    body: "Cancellation and return eligibility vary by listing and are shown at checkout. Refunds, where applicable, are issued to your original payment method.",
  },
  {
    title: "6. Prohibited conduct",
    body: "You may not use Local Connect to sell counterfeit goods, engage in fraud, or harass other users. Violations may result in suspension or termination of your account.",
  },
  {
    title: "7. Limitation of liability",
    body: "Local Connect acts as a marketplace connecting buyers and sellers. We are not responsible for the quality, safety, or legality of items listed by third-party sellers, except as required by law.",
  },
  {
    title: "8. Changes to these terms",
    body: "We may update these terms from time to time. Continued use of Local Connect after changes take effect constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <div className="container py-14 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Terms of Service</h1>
        <p className="mt-3 text-muted-foreground text-sm">Last updated: July 1, 2026</p>
      </div>

      <div className="mt-10 max-w-3xl space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold">{section.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{section.body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-lg font-semibold">Contact us</h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Questions about these terms? Email us at {siteConfig.contact.supportEmail}.
          </p>
        </section>
      </div>
    </div>
  );
}
