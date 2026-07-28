"use client";

import { motion } from "framer-motion";
import { Search, MessageCircle, Package } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "Search by craft, category, or what's nearby — filter by rating, distance, and price to find the right seller.",
  },
  {
    icon: MessageCircle,
    title: "Connect",
    description: "Message the artisan or business directly. Ask about customisation, materials, or timelines before you buy.",
  },
  {
    icon: Package,
    title: "Receive",
    description: "Pay securely, track your order in real time, and get it delivered — or scheduled, for services.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 border-t border-border">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">How Local Connect works</h2>
          <p className="mt-3 text-muted-foreground">Three steps from discovery to doorstep.</p>
        </div>

        <div className="relative grid sm:grid-cols-3 gap-8 sm:gap-6">
          <div className="hidden sm:block absolute top-7 left-[16.5%] right-[16.5%] h-px bg-border" />
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600 border border-primary-100">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-[26ch]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
