import { Link } from "react-router-dom";
import { Target, CalendarClock, Percent, Lock, TrendingUp, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CtaBand, IconTile, PageHero, Pill } from "@/components/brand";

const highlights = [
  { icon: <CalendarClock className="h-5 w-5" />, title: "Save on your schedule", body: "Set a goal and save toward it daily, weekly or monthly." },
  { icon: <Percent className="h-5 w-5" />, title: "Flat 15% PA", body: "Every Target Savings goal earns a fixed 15% per annum." },
  { icon: <Lock className="h-5 w-5" />, title: "Optional permanent lock", body: "Lock a goal permanently to stay disciplined until it matures." },
];

const steps = [
  "Name your goal and choose a target amount and date",
  "Pick how often you save: daily, weekly or monthly",
  "Watch interest build at 15% PA until maturity",
  "Optionally lock the goal permanently for extra discipline",
];

const TargetSavings = () => (
  <div className="min-h-screen bg-background">
    <Navigation />

    <PageHero
      pill={<Pill icon={<Target className="h-4 w-4" />}>Target Savings</Pill>}
      title={
        <>
          Save toward a goal,<br /> <span className="text-brand">earn 15% PA.</span>
        </>
      }
      subtitle="Set a target, choose how often you save, and let interest grow until your goal matures."
      cta={{ to: "/download", label: "Start a Target in the App" }}
    />

    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {highlights.map((h) => (
            <div key={h.title} className="p-8 rounded-2xl border border-border bg-card">
              <IconTile>{h.icon}</IconTile>
              <h3 className="mt-6 text-xl font-semibold text-foreground mb-2">{h.title}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">{h.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 md:py-24 bg-cream-wash border-y border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-6">How it works</h2>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-card rounded-3xl border border-border p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-5 w-5 text-brand" />
              <h3 className="text-lg font-semibold text-foreground">Good to know</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Interest is calculated as Principal × (15% ÷ 365) × eligible days.",
                "Breaking a goal before maturity forfeits accrued interest and attracts a 10% early withdrawal fee on the amount saved.",
                "A permanently locked goal cannot be broken, withdrawn from or unlocked before maturity.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-6">
              Read the full{" "}
              <Link to="/target-savings-terms" className="text-brand hover:underline">
                Target Savings Terms
              </Link>{" "}
              before you start.
            </p>
          </div>
        </div>
      </div>
    </section>

    <CtaBand title="Reach your goals faster." subtitle="Open PennyTree Technologies and start your first Target Savings goal today." />
    <Footer />
  </div>
);

export default TargetSavings;
