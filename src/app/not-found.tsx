import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 mb-6">
        <Compass className="h-7 w-7" />
      </span>
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">We couldn't find that page</h1>
      <p className="mt-3 text-muted-foreground max-w-md">
        The page you're looking for may have moved or doesn't exist. Let's get you back on track.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4" /> Back to home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/explore">Explore listings</Link>
        </Button>
      </div>
    </div>
  );
}
