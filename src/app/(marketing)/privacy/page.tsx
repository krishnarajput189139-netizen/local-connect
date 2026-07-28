import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  {
    title: "1. Information we collect",
    body: "We collect information you provide directly, such as your name, email, phone number, and delivery address when you create an account or place an order. We also collect information about your listings, orders, and messages if you sell on the platform.",
  },
  {
    title: "2. How we use your information",
    body: "We use your information to process orders, facilitate communication between buyers and sellers, personalise your experience, and improve Local Connect. We do not sell your personal information to third parties.",
  },
  {
    title: "3. Location data",
    body: "With your permission, we use your approximate location to show nearby artisans and businesses. You can disable location access at any time from your device settings.",
  },
  {
    title: "4. Sharing with sellers",
    body: "When you place an order, we share the necessary delivery and contact details with the relevant seller so they can fulfil your order.",
  },
  {
    title: "5. Data retention",
    body: "We retain account and order information for as long as your account is active, or as needed to comply with legal obligations, resolve disputes, and enforce our agreements.",
  },
  {
    title: "6. Your rights",
    body: "You may access, update, or request deletion of your personal information at any time from your account settings, or by contacting our support team.",
  },
  {
    title: "7. Cookies",
    body: "We use cookies and similar technologies to keep you signed in, remember your preferences, and understand how the platform is used.",
  },
  {
    title: "8. Changes to this policy",
    body: "We may update this policy from time to time. We will notify you of material changes via email or an in-app notice.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="container py-14 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Privacy Policy</h1>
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
            If you have questions about this policy, reach out to us at {siteConfig.contact.supportEmail}.
          </p>
        </section>
      </div>
    </div>
  );
}
