import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  Send,
  Wallet,
  Receipt,
  Globe,
  TrendingUp,
  FileText,
  Smartphone,
  Lock,
  DollarSign,
  BarChart3,
  Users,
  Briefcase,
  UserPlus,
  Target,
  PiggyBank,
  Dices,
} from "lucide-react";
import appScreenLight from "@/assets/app-screen-light.png";
import appScreenDark from "@/assets/app-screen-dark.png";
import pennMfbLogo from "@/assets/penn-mfb-logo.svg";
import cbnLogo from "@/assets/cbn-logo.webp";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const inView = { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } } as const;

const IconTile = ({ children, size = "md" }: { children: React.ReactNode; size?: "md" | "lg" }) => (
  <div
    className={`${
      size === "lg" ? "w-16 h-16 rounded-2xl" : "w-12 h-12 rounded-xl"
    } bg-accent text-foreground flex items-center justify-center shrink-0`}
  >
    {children}
  </div>
);

const Pill = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 bg-accent text-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6">
    {icon}
    {children}
  </div>
);

const features = [
  { icon: <Send className="h-5 w-5" />, title: "Send & Receive Money", description: "Instant transfers via account number or Penntag. Fast, free, and secure.", href: "/send-receive" },
  { icon: <Wallet className="h-5 w-5" />, title: "Personal & Business Accounts", description: "Tailored accounts for individuals and SMEs with full banking features.", href: "/accounts" },
  { icon: <Receipt className="h-5 w-5" />, title: "Bill Payments", description: "Pay for airtime, data, electricity, cable TV, and more, all in one place.", href: "/send-receive" },
  { icon: <Globe className="h-5 w-5" />, title: "Multi-Currency Vaults", description: "Save in Naira and 5 other currencies. Earn up to 23% PA on Naira vaults.", href: "/vault" },
  { icon: <Target className="h-5 w-5" />, title: "Target Savings", description: "Save toward a goal daily, weekly or monthly and earn a flat 15% PA.", href: "/target-savings" },
  { icon: <PiggyBank className="h-5 w-5" />, title: "Spend & Save", description: "Spend smartly and save as you go, all from one app.", href: "/download" },
  { icon: <TrendingUp className="h-5 w-5" />, title: "Loans", description: "Quick access to flexible loans with transparent terms and fast approval.", href: "/loans" },
  { icon: <Lock className="h-5 w-5" />, title: "Cash Backed Loan", description: "Borrow against your savings with transparent terms.", href: "/loans" },
  { icon: <FileText className="h-5 w-5" />, title: "Invoice Discounting", description: "Invest in vetted short-term business invoices and earn fixed returns.", href: "/invoice-discounting" },
  { icon: <Briefcase className="h-5 w-5" />, title: "Private Credit", description: "Earn predictable returns from vetted, short-term private debt opportunities.", href: "/private-credit" },
  { icon: <Dices className="h-5 w-5" />, title: "Spin & Win", description: "3 free spins every day. Win up to ₦777, paid straight to your wallet.", href: "/spin-and-win" },
];

// Positioned against the phone itself: left cards sit just outside its left edge,
// right cards just outside its right edge, so the group stays centred.
const floatingCards = [
  { icon: <Send className="h-4 w-4" />, label: "Send Money", sub: "Instant Transfer", pos: "top-[5%] right-[calc(100%+2.5rem)]", delay: 0 },
  { icon: <Briefcase className="h-4 w-4" />, label: "Business Account", sub: "For SMEs", pos: "top-[45%] right-[calc(100%+2rem)]", delay: 0.9 },
  { icon: <Lock className="h-4 w-4" />, label: "Vault Savings", sub: "Multi-Currency", pos: "top-[74%] right-[calc(100%+2.25rem)]", delay: 1.2 },
  { icon: <TrendingUp className="h-4 w-4" />, label: "Earn Interest", sub: "Up to 23% PA", pos: "top-[17%] left-[calc(100%+0.5rem)] 2xl:left-[calc(100%+1.5rem)]", delay: 0.6 },
  { icon: <UserPlus className="h-4 w-4" />, label: "Personal Account", sub: "Get Started", pos: "top-[57%] left-[calc(100%-1.25rem)] 2xl:left-[calc(100%+0.75rem)]", delay: 1.5 },
  { icon: <Receipt className="h-4 w-4" />, label: "Bills Payment", sub: "All-in-One", pos: "top-[85%] left-[calc(100%+0.25rem)] 2xl:left-[calc(100%+1.25rem)]", delay: 0.3 },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden bg-cream-wash pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="absolute inset-0 data-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container mx-auto px-4 lg:px-9 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1fr_1.15fr] gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.h1
                variants={fadeInUp}
                className="text-[2.75rem] md:text-6xl lg:text-[4.25rem] font-semibold text-foreground leading-[1.05] tracking-[-0.035em] mb-7"
              >
                Grow your money
                <br />
                <span className="text-brand">with confidence.</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-md leading-relaxed">
                Send money, save in multiple currencies, access loans, and invest in structured opportunities, all in one
                app.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/download"
                  className="inline-flex items-center justify-center h-12 px-7 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/85 transition-colors"
                >
                  Download the App
                </Link>
                <Link
                  to="/download"
                  className="inline-flex items-center justify-center h-12 px-7 rounded-xl border border-border bg-background text-foreground font-medium hover:bg-muted transition-colors"
                >
                  Get PennyTree Technologies
                </Link>
              </motion.div>
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mt-9">
                {[
                  { icon: <Shield className="h-3.5 w-3.5" />, text: "CBN Regulated" },
                  { icon: <Lock className="h-3.5 w-3.5" />, text: "Secure Transfers" },
                  { icon: <Users className="h-3.5 w-3.5" />, text: "100k+ Users" },
                ].map((b) => (
                  <div
                    key={b.text}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground border border-border rounded-full px-3.5 py-1.5 bg-background/60"
                  >
                    <span className="text-brand">{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Phone, centred in its column with the cards around it */}
            <motion.div
              className="flex justify-center py-6"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <div className="relative">
                <motion.div
                  className="relative z-[1]"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-[270px] md:w-[300px] xl:w-[280px] 2xl:w-[300px] rounded-[2.8rem] bg-[hsl(0_0%_9%)] p-[10px] shadow-xl">
                    <div className="rounded-[2.2rem] overflow-hidden bg-background">
                      <img src={appScreenLight} alt="PennyTree Technologies App" className="w-full h-auto block dark:hidden" />
                      <img src={appScreenDark} alt="PennyTree Technologies App" className="w-full h-auto hidden dark:block" />
                    </div>
                  </div>
                </motion.div>
                {floatingCards.map((c) => (
                  <motion.div
                    key={c.label}
                    className={`absolute ${c.pos} z-[2] hidden xl:flex items-center gap-2.5 whitespace-nowrap bg-card border border-border rounded-2xl px-3.5 py-2.5 shadow-lg`}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4 + c.delay, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
                  >
                    <div className="w-8 h-8 rounded-full bg-accent text-foreground flex items-center justify-center">{c.icon}</div>
                    <div>
                      <p className="text-[13px] font-semibold text-foreground leading-tight">{c.label}</p>
                      <p className="text-[11px] text-muted-foreground">{c.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Powered by */}
      <section className="py-16 md:py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6 max-w-3xl mx-auto mb-10">
            <div className="h-px flex-1 bg-border" />
            <p className="text-sm text-muted-foreground tracking-[0.25em] uppercase">Powered by</p>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="flex flex-col items-center gap-10">
            <img src={pennMfbLogo} alt="Penn Microfinance Bank" className="h-20 md:h-28 w-auto object-contain" />
            <div className="flex items-center gap-5">
              <img src={cbnLogo} alt="Central Bank of Nigeria" className="h-20 md:h-24 w-auto object-contain" />
              <div className="h-16 w-px bg-border" />
              <div>
                <p className="text-muted-foreground">Licensed and regulated by the</p>
                <p className="text-lg font-semibold text-foreground">Central Bank of Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-20 md:py-28 bg-cream-wash">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-14" {...inView} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-[3.25rem] font-semibold tracking-[-0.03em] text-foreground mb-4">
              Everything you need, <span className="text-brand">one app</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From everyday payments to long-term savings and investments. PennyTree Technologies has you covered.
            </motion.p>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto" {...inView} variants={stagger}>
            {features.map((f) => (
              <motion.div key={f.title} variants={fadeInUp}>
                <Link
                  to={f.href}
                  className="group flex flex-col h-full min-h-[240px] p-8 rounded-2xl border border-border bg-card/80 hover:bg-card hover:border-foreground/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <IconTile>{f.icon}</IconTile>
                  <h3 className="mt-6 text-xl font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">{f.description}</p>
                  <span className="mt-auto pt-4 inline-flex items-center text-sm font-medium text-brand opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    Learn more <ArrowUpRight className="h-4 w-4 ml-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vault highlight */}
      <section className="py-20 md:py-28 bg-cream-wash border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...inView} variants={stagger}>
              <motion.div variants={fadeInUp}>
                <Pill icon={<Globe className="h-4 w-4" />}>Multi-Currency Vaults</Pill>
              </motion.div>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-foreground mb-6 leading-[1.05]">
                Earn up to <span className="text-brand">23% PA</span> on your Naira savings
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Save in Naira and 5 additional currencies. Lock funds for higher returns or choose flexible options. Watch
                your money grow while you sleep.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-xs text-muted-foreground mb-8">
                Returns vary by currency. 23% applies to eligible Naira vault products.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <Link
                  to="/vault"
                  className="inline-flex items-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/85 transition-colors"
                >
                  Explore Vaults <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="bg-card rounded-3xl border border-border p-8 shadow-xl"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Naira Vault</p>
                  <p className="text-3xl font-bold text-foreground">₦5,000,000</p>
                </div>
                <div className="bg-accent text-foreground px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" /> +23% PA
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { month: "Jan", val: 19 },
                  { month: "Mar", val: 28 },
                  { month: "Jun", val: 39 },
                  { month: "Sep", val: 49 },
                  { month: "Dec", val: 63 },
                ].map((m) => (
                  <div key={m.month} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-8">{m.month}</span>
                    <div className="flex-1 bg-muted rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        className="h-full bg-brand rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${m.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-border grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xl font-bold text-brand">₦1.15M</p>
                  <p className="text-xs text-muted-foreground">Interest Earned</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">12</p>
                  <p className="text-xs text-muted-foreground">Months</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">6</p>
                  <p className="text-xs text-muted-foreground">Currencies</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Private credit */}
      <section className="py-20 md:py-28 bg-cream-wash border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="relative bg-card rounded-3xl border border-border p-8 shadow-xl overflow-hidden order-2 lg:order-1"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4 blur-[2px] select-none" aria-hidden="true">
                {[
                  { sector: "Agriculture", title: "Grain Export Working Capital", rate: "22% p.a.", progress: 72 },
                  { sector: "Healthcare", title: "Pharma Distribution Facility", rate: "20% p.a.", progress: 45 },
                  { sector: "Manufacturing", title: "Packaging LPO Finance", rate: "24% p.a.", progress: 88 },
                ].map((d) => (
                  <div key={d.title} className="border border-border rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-brand uppercase tracking-wide">{d.sector}</span>
                      <span className="text-sm font-semibold text-foreground">{d.rate}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground mb-3">{d.title}</p>
                    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                      <div className="h-full bg-brand rounded-full" style={{ width: `${d.progress}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5">{d.progress}% funded</p>
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="px-5 py-2 rounded-full text-sm font-semibold bg-primary text-primary-foreground">Coming Soon</span>
              </div>
            </motion.div>

            <motion.div className="order-1 lg:order-2" {...inView} variants={stagger}>
              <motion.div variants={fadeInUp}>
                <Pill icon={<Briefcase className="h-4 w-4" />}>Private Credit: Coming Soon</Pill>
              </motion.div>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-foreground mb-6 leading-[1.05]">
                Earn <span className="text-brand">predictable returns</span> from private debt
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Access vetted, short-term debt opportunities financing real businesses across Nigeria. Structured,
                transparent, with target returns of 18% to 24% p.a.
              </motion.p>
              <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { value: "18% to 24%", label: "Target Returns" },
                  { value: "30 to 180", label: "Days Tenor" },
                  { value: "₦500K", label: "Min. Investment" },
                ].map((s) => (
                  <div key={s.label} className="text-center bg-card/70 rounded-xl p-4 border border-border">
                    <p className="text-lg font-bold text-brand">{s.value}</p>
                    <p className="text-[11px] text-muted-foreground uppercase tracking-wide">{s.label}</p>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={fadeInUp}>
                <Link
                  to="/private-credit"
                  className="inline-flex items-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/85 transition-colors"
                >
                  Join the Waitlist <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 md:py-28 bg-cream-wash border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...inView} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-[3.25rem] font-semibold tracking-[-0.03em] text-foreground mb-4">
              Why <span className="text-brand">PennyTree Technologies</span>?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              Built for trust, designed for growth.
            </motion.p>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-5xl mx-auto" {...inView} variants={stagger}>
            {[
              { icon: <DollarSign className="h-7 w-7" />, value: "Free", label: "Transfers", description: "Send money to anyone at zero cost" },
              { icon: <BarChart3 className="h-7 w-7" />, value: "23%", label: "PA Returns", description: "Earn up to 23% per annum on Naira Vault" },
              { icon: <Shield className="h-7 w-7" />, value: "CBN", label: "Regulated", description: "Powered by Penn Microfinance Bank. Licensed and regulated by the CBN." },
              { icon: <Smartphone className="h-7 w-7" />, value: "24/7", label: "Mobile Access", description: "Bank anytime, anywhere from your phone" },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeInUp} className="text-center flex flex-col items-center">
                <IconTile size="lg">{item.icon}</IconTile>
                <div className="mt-5 text-4xl font-bold font-display tracking-tight text-foreground">{item.value}</div>
                <div className="text-base font-semibold text-brand mt-1 mb-2">{item.label}</div>
                <p className="text-sm text-muted-foreground max-w-[220px]">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-24 md:py-32 bg-band text-band-foreground">
        <motion.div className="container mx-auto px-4 max-w-3xl text-center" {...inView} variants={stagger}>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-[3.25rem] font-semibold tracking-[-0.03em] mb-6">
            Start Growing Today.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-band-foreground/70 mb-10 max-w-xl mx-auto">
            Download PennyTree Technologies and take control of your financial future.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/download"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-band-cream text-[hsl(0_0%_7%)] text-lg font-medium hover:bg-band-cream/85 transition-colors"
            >
              Download the App
            </Link>
            <Link
              to="/download"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-band-foreground/30 text-band-foreground text-lg font-medium hover:bg-band-foreground/5 transition-colors"
            >
              Get Started
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
