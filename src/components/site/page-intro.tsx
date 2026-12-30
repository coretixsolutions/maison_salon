import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Optional short note shown as a badge, e.g. "Detailed page in Phase 6". */
  notice?: string;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/** Shared page opener for inner pages. Keep top padding generous under the fixed header. */
export function PageIntro({
  eyebrow,
  title,
  description,
  notice,
  children,
  align = "left",
  tone = "light",
  className,
}: PageIntroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line",
        tone === "dark" ? "bg-obsidian text-ivory" : "bg-ivory",
        className,
      )}
    >
      <div className="container-editorial pb-16 pt-16 sm:pb-20 sm:pt-24 lg:pt-28">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align={align}
          tone={tone}
          as="h1"
          size="lg"
        />
        {notice && (
          <div className={cn("mt-8", align === "center" && "flex justify-center")}>
            <Badge tone={tone === "dark" ? "gold" : "gold"}>{notice}</Badge>
          </div>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
