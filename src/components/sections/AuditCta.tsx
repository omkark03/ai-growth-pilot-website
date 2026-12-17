import { auditCta } from "@/content/home";
import { routes } from "@/content/links";
import { CtaBand } from "@/components/ui/CtaBand";

/** Closing call to action: free growth audit (scrolls back to the hero tool) or book a call. */
export function AuditCta() {
  return (
    <div className="container-site pb-[var(--section)]">
      <CtaBand text={auditCta} primaryHref={routes.growthCheck} secondaryHref={routes.book} />
    </div>
  );
}
