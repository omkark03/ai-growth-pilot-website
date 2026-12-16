import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T, plain } from "@/components/ui/T";
import { Label, InlineList } from "@/components/ui/Badge";
import { GrowthCheck } from "./GrowthCheck";

export function Hero() {
  return (
    <section id="hero" className="pb-10 pt-6 sm:pt-10">
      <div className="container-site grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-5">
        <div className="panel flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-16 lg:min-h-[620px]">
          <Label kind="status">
            <T>{hero.status}</T>
          </Label>

          <h1 className="mt-7 font-display text-h1">
            <span className="block font-light">{hero.lineLight}</span>
            <span className="block font-semibold">{hero.lineBold}</span>
          </h1>

          <p className="mt-7 max-w-[36rem] text-lead text-ink-2">{hero.sub}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={hero.primary.href} size="lg">
              {hero.primary.label} <Arrow />
            </ButtonLink>
            <a href={plain(hero.phone.href)} className="text-[15px] font-semibold underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-brand">
              <T>{hero.phone.label}</T>
            </a>
          </div>

          <InlineList className="mt-10" items={hero.proof.map((p) => <T key={p}>{p}</T>)} />
        </div>

        <GrowthCheck />
      </div>
    </section>
  );
}
