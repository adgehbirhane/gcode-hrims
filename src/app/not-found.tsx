import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The requested GCode HRIMS page could not be found.
      </p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href="/">Return Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Get My Free Demo</Link>
        </Button>
      </div>
    </div>
  );
}
