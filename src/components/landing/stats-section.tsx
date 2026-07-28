"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { platformStats } from "@/lib/mock-data";

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const [display, setDisplay] = React.useState("0");

  React.useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  React.useEffect(() => {
    const unsub = springValue.on("change", (latest) => {
      setDisplay(
        decimals > 0
          ? latest.toFixed(decimals)
          : Math.floor(latest).toLocaleString("en-IN")
      );
    });
    return unsub;
  }, [springValue, decimals]);

  return <span ref={ref}>{display}</span>;
}

export function StatsSection() {
  return (
    <section className="py-16 border-b border-border bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {platformStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <p className="text-3xl sm:text-4xl font-semibold tracking-tight font-mono">
                <Counter value={stat.value} decimals={"decimals" in stat ? stat.decimals : 0} />
                {stat.suffix}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
