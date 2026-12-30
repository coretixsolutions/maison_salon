import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { StyleguideDemos } from "@/components/site/styleguide-demos";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";
import { CardSkeleton, SectionLoading, Skeleton, Spinner } from "@/components/ui/skeleton";
import { Stars } from "@/components/ui/stars";
import { Textarea } from "@/components/ui/textarea";
import { ServiceCard } from "@/components/ui/service-card";
import { StylistCard } from "@/components/ui/stylist-card";
import { services } from "@/lib/data/services";
import { stylists } from "@/lib/data/stylists";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const colours = [
  { token: "ivory", name: "Porcelain Ivory", hex: "#F7F3ED", role: "Page canvas", cls: "bg-ivory border border-line" },
  { token: "champagne", name: "Champagne", hex: "#E8DCCB", role: "Soft surfaces, tints", cls: "bg-champagne" },
  { token: "gold", name: "Antique Gold", hex: "#AD916B", role: "Accent, rules, focus", cls: "bg-gold" },
  { token: "taupe", name: "Warm Taupe", hex: "#B7A897", role: "Secondary on dark", cls: "bg-taupe" },
  { token: "espresso", name: "Espresso", hex: "#493A30", role: "Body text, dark panels", cls: "bg-espresso" },
  { token: "obsidian", name: "Deep Obsidian", hex: "#211C19", role: "Cinematic dark", cls: "bg-obsidian" },
];

const motionRows = [
  ["instant", "0.08s", "Tooltip, focus ring, badge"],
  ["fast", "0.18s", "Button feedback, icon swap, chip"],
  ["normal", "0.35s", "Modal, card expand, page enter"],
  ["slow", "0.6s", "Hero entrance, reveal"],
  ["crawl", "1.0s", "Deliberate storytelling only"],
];

const zRows = [
  ["base", "0"], ["raised", "10"], ["sticky", "30"], ["header", "40"],
  ["overlay", "60"], ["modal", "70"], ["toast", "80"],
];

function Block({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        size="md"
        id={`${id}-title`}
      />
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function StyleguidePage() {
  const sampleService = services[0];
  const sampleStylist = stylists[0];
  return (
    <>
      <PageIntro
        eyebrow="Design system"
        title="The MAISON SALON language."
        description="Tokens, typography, motion and shared components for the foundation. Every value on this page comes from one source in globals.css and motion-tokens.ts."
        notice="Foundation · Phase 2"
      />

      <div className="container-editorial">
        <Block
          id="colour"
          eyebrow="01 — Colour"
          title="Colour tokens"
          description="Tailwind utilities map directly to the six locked brand tones."
        >
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {colours.map((c) => (
              <li key={c.token} className="flex items-stretch gap-5 rounded-lg border border-line bg-surface p-4">
                <span className={`block w-24 shrink-0 rounded-md ${c.cls}`} aria-hidden="true" />
                <div className="flex flex-col justify-center gap-1">
                  <span className="font-display text-2xl leading-none text-ink">{c.name}</span>
                  <span className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                    {c.hex} · {c.token}
                  </span>
                  <span className="mt-1 text-sm text-ink-soft">{c.role}</span>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block
          id="typography"
          eyebrow="02 — Typography"
          title="Type specimens"
          description="Cormorant Garamond for editorial display. Manrope for functional text."
        >
          <div className="flex flex-col gap-10">
            <div className="rounded-lg border border-line bg-surface p-6 sm:p-10">
              <p className="eyebrow text-gold-ink">Display XL · Cormorant Garamond 300</p>
              <p className="h-display-xl mt-4 text-ink">Quiet luxury</p>
            </div>
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="rounded-lg border border-line bg-surface p-6 sm:p-10">
                <p className="eyebrow text-gold-ink">Display LG · 300 / italic</p>
                <p className="h-display-lg mt-4 text-ink">
                  The art of the <em className="italic">unhurried</em> hour
                </p>
              </div>
              <div className="rounded-lg border border-line bg-surface p-6 sm:p-10">
                <p className="eyebrow text-gold-ink">Display MD · 400</p>
                <p className="h-display-md mt-4 text-ink">A room built on slowness</p>
                <p className="eyebrow mt-8 text-gold-ink">Eyebrow · Manrope 600 · 0.24em</p>
                <div className="mt-6 flex flex-col gap-2 text-ink-soft">
                  <p className="text-lg">Body large · Manrope 400 · 1.75</p>
                  <p className="text-base">Body base · Manrope 400 — cut, colour and ritual, composed with patience.</p>
                  <p className="text-sm text-ink-muted">Caption · ink-muted for secondary information.</p>
                </div>
              </div>
            </div>
          </div>
        </Block>

        <Block
          id="buttons"
          eyebrow="03 — Actions"
          title="Buttons"
          description="Five variants and three sizes. Press feedback comes from the snappy spring token; reduced motion removes the scale."
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-4">
              <Button>Primary action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="inverse" className="border-line-strong">Inverse</Button>
              <Button variant="link">Text link</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button loading loadingText="Saving">Save</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href="/booking" size="lg">Book an appointment</ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg">Explore services</ButtonLink>
            </div>
          </div>
        </Block>

        <Block id="badges" eyebrow="04 — Status" title="Badges, stars and loading states">
          <div className="flex flex-col gap-10">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="gold">Gold</Badge>
              <Badge tone="neutral">Neutral</Badge>
              <Badge tone="dark">Dark</Badge>
              <Badge tone="success">Confirmed</Badge>
              <Badge tone="danger">Cancelled</Badge>
              <Badge tone="info">In preparation</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Stars rating={5} size="md" />
              <Stars rating={4} size="md" />
              <Stars rating={4.9} />
              <Spinner />
            </div>
            <div className="grid gap-6 sm:grid-cols-[1fr_2fr]">
              <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-6">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-7 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <CardSkeleton />
                <CardSkeleton />
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-line">
              <SectionLoading label="Loading example section" />
            </div>
          </div>
        </Block>

        <Block
          id="forms"
          eyebrow="05 — Forms"
          title="Form controls"
          description="Labels, hints and error text are wired with ids. Focus uses the antique gold ring."
        >
          <div className="grid gap-8 rounded-lg border border-line bg-surface p-6 sm:p-10 lg:grid-cols-2">
            <Field id="sg-name" label="Full name" hint="As it should appear on the booking.">
              <Input id="sg-name" name="name" placeholder="Camille Rousseau" autoComplete="name" aria-describedby="sg-name-hint" />
            </Field>
            <Field id="sg-email" label="Email address" error="Enter a valid email address.">
              <Input id="sg-email" name="email" type="email" defaultValue="camille@" aria-invalid="true" aria-describedby="sg-email-error" />
            </Field>
            <Field id="sg-service" label="Service">
              <Select id="sg-service" name="service" defaultValue="svc-signature-cut">
                {services.slice(0, 4).map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </Select>
            </Field>
            <Field id="sg-notes" label="Notes for your stylist" optional>
              <Textarea id="sg-notes" name="notes" placeholder="Anything we should know?" />
            </Field>
            <div className="flex items-center gap-4 lg:col-span-2">
              <Button>Send request</Button>
              <Button variant="ghost">Clear</Button>
            </div>
          </div>
        </Block>

        <Block
          id="media"
          eyebrow="06 — Media"
          title="Image containers, service cards and stylist cards"
          description="Placeholders appear where an image is not yet available. Cards link to their detail routes."
        >
          <div className="flex flex-col gap-12">
            <div className="grid gap-6 sm:grid-cols-3">
              <MediaFrame aspect="portrait" alt="" placeholderLabel="Portrait 4:5" />
              <MediaFrame aspect="square" alt="" placeholderLabel="Square 1:1" />
              <MediaFrame aspect="wide" alt="" placeholderLabel="Wide 16:7" />
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard service={sampleService} imageSrc={null} />
              <ServiceCard service={services[2]} imageSrc={null} />
              <ServiceCard service={services[3]} imageSrc={null} aspect="tall" />
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <StylistCard stylist={sampleStylist} imageSrc={null} />
              <StylistCard stylist={stylists[1]} imageSrc={null} />
              <StylistCard stylist={stylists[3]} imageSrc={null} />
            </div>
          </div>
        </Block>

        <Block
          id="overlays"
          eyebrow="07 — Overlays"
          title="Dialog and toast"
          description="Both trap or announce focus correctly and respect reduced motion."
        >
          <StyleguideDemos />
        </Block>

        <Block
          id="motion"
          eyebrow="08 — Motion and layers"
          title="Motion tokens and z-index scale"
          description="GSAP handles scroll choreography in later phases. Three.js stays inside the gallery."
        >
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-lg border border-line bg-surface">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Motion duration tokens</caption>
                <thead className="bg-champagne/60 text-xs uppercase tracking-[0.16em] text-ink-soft">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Token</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Value</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Use</th>
                  </tr>
                </thead>
                <tbody>
                  {motionRows.map(([token, value, use]) => (
                    <tr key={token} className="border-t border-line">
                      <td className="px-5 py-3 font-medium text-ink">{token}</td>
                      <td className="px-5 py-3 font-mono text-xs text-ink-muted">{value}</td>
                      <td className="px-5 py-3 text-ink-soft">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-hidden rounded-lg border border-line bg-surface">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Layering tokens</caption>
                <thead className="bg-champagne/60 text-xs uppercase tracking-[0.16em] text-ink-soft">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Layer</th>
                    <th scope="col" className="px-5 py-3 font-semibold">z-index</th>
                  </tr>
                </thead>
                <tbody>
                  {zRows.map(([name, value]) => (
                    <tr key={name} className="border-t border-line">
                      <td className="px-5 py-3 font-medium text-ink">--z-{name}</td>
                      <td className="px-5 py-3 font-mono text-xs text-ink-muted">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Block>
      </div>
    </>
  );
}
