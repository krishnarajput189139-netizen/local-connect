import Link from "next/link";
import type { Metadata } from "next";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Verify your email" };

export default function VerifyPage() {
  return (
    <div className="text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <MailCheck className="h-7 w-7" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">Check your inbox</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We've sent a verification link to your email. Click it to activate your account.
      </p>
      <Button asChild className="mt-6 w-full" size="lg" variant="outline">
        <Link href="/login">Back to log in</Link>
      </Button>
    </div>
  );
}
