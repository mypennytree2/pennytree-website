import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** Cream square holding an icon, used on cards and stats. */
export const IconTile = ({ children, size = "md" }: { children: ReactNode; size?: "md" | "lg" }) => (
  <div
    className={`${
      size === "lg" ? "w-16 h-16 rounded-2xl" : "w-12 h-12 rounded-xl"
    } bg-accent text-foreground flex items-center justify-center shrink-0`}
  >
    {children}
  </div>
);

/** Small cream eyebrow pill above a heading. */
export const Pill = ({ icon, children }: { icon?: ReactNode; children: ReactNode }) => (
  <div className="inline-flex items-center gap-2 bg-accent text-foreground px-4 py-1.5 rounded-full text-sm font-medium">
    {icon}
    {children}
  </div>
);

/** Primary black pill link. */
export const PrimaryLink = ({ to, children, arrow = true }: { to: string; children: ReactNode; arrow?: boolean }) => (
  <Link
    to={to}
    className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/85 transition-colors"
  >
    {children}
    {arrow && <ArrowRight className="h-4 w-4 ml-2" />}
  </Link>
);

/** Page hero on the cream wash. `title` may contain a <span className="text-brand"> highlight. */
export const PageHero = ({
  pill,
  title,
  subtitle,
  note,
  cta,
}: {
  pill?: ReactNode;
  title: ReactNode;
  subtitle: ReactNode;
  note?: ReactNode;
  cta?: { to: string; label: string };
}) => (
  <section className="relative overflow-hidden bg-cream-wash pt-32 pb-20 md:pt-40 md:pb-28">
    <div className="absolute inset-0 data-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
    <div className="container mx-auto px-4 relative">
      <div className="max-w-3xl mx-auto text-center">
        {pill && <div className="mb-6">{pill}</div>}
        <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.035em] text-foreground mb-6 leading-[1.05]">{title}</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">{subtitle}</p>
        {note && <p className="text-xs text-muted-foreground mt-4 max-w-md mx-auto">{note}</p>}
        {cta && (
          <div className="mt-9">
            <PrimaryLink to={cta.to}>{cta.label}</PrimaryLink>
          </div>
        )}
      </div>
    </div>
  </section>
);

/** Black closing band with a cream primary button. */
export const CtaBand = ({
  title,
  subtitle,
  cta = { to: "/download", label: "Download the App" },
  children,
}: {
  title: ReactNode;
  subtitle: ReactNode;
  cta?: { to: string; label: string };
  children?: ReactNode;
}) => (
  <section className="py-24 md:py-28 bg-band text-band-foreground">
    <div className="container mx-auto px-4 max-w-3xl text-center">
      <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-6">{title}</h2>
      <p className="text-lg text-band-foreground/70 mb-10 max-w-xl mx-auto">{subtitle}</p>
      <Link
        to={cta.to}
        className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-band-cream text-[hsl(0_0%_7%)] text-lg font-medium hover:bg-band-cream/85 transition-colors"
      >
        {cta.label}
      </Link>
      {children}
    </div>
  </section>
);
