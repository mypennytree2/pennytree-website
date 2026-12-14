import { Dices, Gift, Wallet, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CtaBand, IconTile, PageHero, Pill } from "@/components/brand";

const highlights = [
  { icon: <Dices className="h-5 w-5" />, title: "3 free spins daily", body: "Every day you get three free spins in the PennyTree Technologies app." },
  { icon: <Gift className="h-5 w-5" />, title: "Prizes up to ₦777", body: "Each spin can land a cash prize of up to ₦777." },
  { icon: <Wallet className="h-5 w-5" />, title: "Paid to your wallet", body: "Winnings go straight to your PennyTree Technologies wallet." },
];

const SpinAndWin = () => (
  <div className="min-h-screen bg-background">
    <Navigation />

    <PageHero
      pill={<Pill icon={<Sparkles className="h-4 w-4" />}>Spin & Win</Pill>}
      title={
        <>
          Spin daily, <span className="text-brand">win up to ₦777.</span>
        </>
      }
      subtitle="Three free spins every day, with prizes paid straight to your wallet. Just for fun."
      cta={{ to: "/download", label: "Spin in the App" }}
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

    <CtaBand title="Your daily spins are waiting." subtitle="Open the app and use today's three free spins." />
    <Footer />
  </div>
);

export default SpinAndWin;
