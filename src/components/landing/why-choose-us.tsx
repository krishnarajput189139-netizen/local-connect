"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Truck, BadgeIndianRupee, MessagesSquare } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Verified sellers",
    description: "Every artisan and business goes through document and identity verification before listing.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Fair, transparent pricing",
    description: "Sellers keep more of every sale — no hidden platform mark-ups passed on to you.",
  },
  {
    icon: MessagesSquare,
    title: "Direct communication",
    description: "Message sellers directly to customise orders, ask questions, or negotiate for bulk buys.",
  },
  {
    icon: Truck,
    title: "Real-time tracking",
    description: "Track deliveries and service bookings from confirmation to completion, in one place.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24 bg-slate-950 text-white">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Why choose Local Connect</h2>
          <p className="mt-3 text-slate-400">
            Built for trust between neighbours — not just another marketplace.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500">
                <reason.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-semibold">{reason.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
