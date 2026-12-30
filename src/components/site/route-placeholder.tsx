import { PageIntro } from "@/components/site/page-intro";
import { ButtonLink } from "@/components/ui/button";

/**
 * Calm holding content for routes that are scheduled for a later phase.
 * Replaced by the full experience in the matching phase.
 */
export function RoutePlaceholder({
  eyebrow,
  title,
  description,
  phase,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  description: string;
  phase: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} description={description} notice={`In preparation · ${phase}`} />
      <section className="container-editorial section-pad">
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink href={primary?.href ?? "/booking"}>{primary?.label ?? "Book an appointment"}</ButtonLink>
          <ButtonLink href={secondary?.href ?? "/services"} variant="secondary">
            {secondary?.label ?? "Explore services"}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
