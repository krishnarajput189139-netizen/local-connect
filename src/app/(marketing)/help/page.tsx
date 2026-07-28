import type { Metadata } from "next";
import Link from "next/link";
import { Package, Store, ShieldCheck, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Help Center" };

const topics = [
  {
    icon: Package,
    title: "Orders & delivery",
    description: "Track orders, understand delivery timelines, and manage returns.",
    href: "/faq",
  },
  {
    icon: Store,
    title: "Selling on Local Connect",
    description: "Set up your artisan or business profile and list your first product or service.",
    href: "/register?role=artisan",
  },
  {
    icon: ShieldCheck,
    title: "Trust & verification",
    description: "How seller verification works and what buyer protection covers.",
    href: "/faq",
  },
  {
    icon: MessageCircle,
    title: "Contact support",
    description: "Reach our support team directly for anything not covered here.",
    href: "/contact",
  },
];

const feeTiers = [
  { category: "Handloom, Textiles & Jewellery", commission: "8%", payout: "Weekly" },
  { category: "Pottery, Art & Home Décor", commission: "8%", payout: "Weekly" },
  { category: "Food & Spices", commission: "10%", payout: "Weekly" },
  { category: "Services (Wellness, Repairs, Tailoring)", commission: "12%", payout: "Weekly" },
];

export default function HelpPage() {
  return (
    <div className="container py-14 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Help Center</h1>
        <p className="mt-3 text-muted-foreground">
          Find answers about ordering, selling, and using Local Connect — or reach out to our team directly.
        </p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {topics.map((topic) => (
          <Link
            key={topic.title}
            href={topic.href}
            className="group flex flex-col rounded-2xl border border-border p-5 hover:shadow-elevated transition-all hover:-translate-y-0.5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
              <topic.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-sm">{topic.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed flex-1">{topic.description}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
              Learn more <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>

      <section id="pricing" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl font-semibold tracking-tight">Pricing & fees for sellers</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Local Connect only earns when you do. Commission is deducted automatically from each order — there
          are no monthly listing fees.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Commission</th>
                <th className="px-5 py-3 font-medium">Payout schedule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {feeTiers.map((tier) => (
                <tr key={tier.category}>
                  <td className="px-5 py-3">{tier.category}</td>
                  <td className="px-5 py-3 font-medium">{tier.commission}</td>
                  <td className="px-5 py-3 text-muted-foreground">{tier.payout}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <Button asChild>
            <Link href="/register?role=business">Start selling</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
