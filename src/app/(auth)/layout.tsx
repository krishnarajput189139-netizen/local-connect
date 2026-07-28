import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Buy directly from verified local artisans and businesses",
  "Track every order in real time, from confirmation to delivery",
  "Message sellers directly to customise your order",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate opacity-10" />
        <Link href="/" className="relative flex items-center gap-2 z-10">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur font-bold text-sm">
            LC
          </span>
          <span className="font-semibold text-lg">Local Connect</span>
        </Link>

        <div className="relative z-10 max-w-md">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Discover Local. Support Local.
          </h2>
          <ul className="mt-8 space-y-4">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-white/90">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} Local Connect. All rights reserved.
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
