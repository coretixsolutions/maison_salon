import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <header className="border-b border-line">
        <div className="container-editorial flex h-16 items-center lg:h-[76px]">
          <Link href="/" className="font-display text-[1.7rem] leading-none text-ink">
            {siteConfig.name}
          </Link>
        </div>
      </header>
      <main className="container-editorial flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow text-gold-ink">404 — Room not found</p>
        <p className="font-display mt-8 text-[clamp(3.5rem,9vw,7rem)] font-light leading-[0.9] text-gold-ink" aria-hidden="true">
          404
        </p>
        <h1 className="h-display-md mt-6 text-ink">This room does not exist.</h1>
        <p className="prose-editorial mt-5 mx-auto text-center">
          The page may have moved, or the appointment for it never existed. The house is still
          open.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/" iconLeft={<Home aria-hidden="true" className="size-4" />}>
            Return home
          </ButtonLink>
          <ButtonLink
            href="/booking"
            variant="secondary"
            iconRight={<ArrowRight aria-hidden="true" className="size-4" />}
          >
            Book an appointment
          </ButtonLink>
        </div>
      </main>
    </div>
  );
}
