import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Send,
  Globe,
  TrendingUp,
  FileText,
  Briefcase,
  CreditCard,
  PiggyBank,
  Target,
  Wallet,
  Coins,
  Banknote,
  Lock,
  Dices,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import logo from "@/assets/pennytree-logo.png";

type NavLink = { icon: JSX.Element; name: string; href: string };

type NavEntry = {
  icon: JSX.Element;
  name: string;
  description: string;
  href?: string;
  bullets?: string[];
  links?: NavLink[];
};

const iconCls = "h-5 w-5";
const subIconCls = "h-[18px] w-[18px]";

const businessItems: NavEntry[] = [
  {
    icon: <Briefcase className={iconCls} />,
    name: "Business Accounts",
    description: "Tailored accounts for SMEs",
    bullets: ["Invoice management", "Business payments", "Team access"],
    href: "/accounts",
  },
  {
    icon: <FileText className={iconCls} />,
    name: "Invoice Discounting",
    description: "Invest in vetted short-term invoices",
    bullets: ["Fixed ROI", "Short-term deals", "Professionally vetted"],
    href: "/invoice-discounting",
  },
];

const productItems: NavEntry[] = [
  {
    icon: <Send className={iconCls} />,
    name: "Send & Receive",
    description: "Send and receive money instantly",
    bullets: ["Free transfers", "Penntag support", "Instant settlement"],
    href: "/send-receive",
  },
  {
    icon: <CreditCard className={iconCls} />,
    name: "Bill Payments",
    description: "Pay bills seamlessly from the app",
    bullets: ["Airtime & data", "Electricity", "Cable TV"],
    href: "/send-receive",
  },
  {
    icon: <PiggyBank className={iconCls} />,
    name: "Savings & Investments",
    description: "Grow your money your way",
    links: [
      { icon: <Globe className={subIconCls} />, name: "Multi-Currency Vaults", href: "/vault" },
      { icon: <Target className={subIconCls} />, name: "Target Savings", href: "/target-savings" },
      { icon: <Wallet className={subIconCls} />, name: "Spend & Save", href: "/download" },
    ],
  },
  {
    icon: <TrendingUp className={iconCls} />,
    name: "Loans",
    description: "Quick access to flexible financing",
    links: [
      { icon: <Coins className={subIconCls} />, name: "Micro Loan", href: "/loans" },
      { icon: <Banknote className={subIconCls} />, name: "Standard Loan", href: "/loans" },
      { icon: <Lock className={subIconCls} />, name: "Cash Backed Loan", href: "/loans" },
    ],
  },
  {
    icon: <Briefcase className={iconCls} />,
    name: "Private Credit",
    description: "Earn returns from private debt",
    bullets: ["18% to 24% target returns", "Vetted opportunities", "Coming soon"],
    href: "/private-credit",
  },
  {
    icon: <Dices className={iconCls} />,
    name: "Spin & Win",
    description: "Free daily spins, prizes up to ₦777",
    bullets: ["3 free spins daily", "Prizes to your wallet", "Play for fun"],
    href: "/spin-and-win",
  },
];

const menus = [
  { label: "PennyTree Technologies for Business", items: businessItems, wide: false },
  { label: "Products", items: productItems, wide: true },
];

const IconTile = ({ children }: { children: JSX.Element }) => (
  <div className="w-10 h-10 rounded-xl bg-accent text-foreground flex items-center justify-center shrink-0">
    {children}
  </div>
);

const MenuEntry = ({ item }: { item: NavEntry }) => {
  const body = (
    <>
      <IconTile>{item.icon}</IconTile>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{item.name}</p>
        <p className="text-[13px] text-muted-foreground">{item.description}</p>
        {item.bullets && (
          <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5">
            {item.bullets.map((b) => (
              <li key={b} className="text-xs text-brand">
                • {b}
              </li>
            ))}
          </ul>
        )}
        {item.links && (
          <ul className="mt-2 space-y-0.5">
            {item.links.map((l) => (
              <li key={l.name}>
                <Link
                  to={l.href}
                  className="flex items-center gap-2.5 py-1.5 text-sm text-foreground/80 hover:text-foreground transition-colors"
                >
                  {l.icon}
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );

  return item.href ? (
    <Link to={item.href} className="flex gap-3.5 p-3 rounded-xl hover:bg-muted transition-colors">
      {body}
    </Link>
  ) : (
    <div className="flex gap-3.5 p-3 rounded-xl">{body}</div>
  );
};

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors ${className}`}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const close = () => setIsOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b border-border/60 ${
        isOpen ? "bg-background" : "bg-background/90 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-9">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5" onClick={close}>
            <img src={logo} alt="PennyTree Technologies Logo" className="w-7 h-8 object-contain dark:invert" />
            <span className="font-display text-xl font-bold tracking-tight text-foreground">PennyTree Technologies</span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-7">
            {menus.map((menu) => (
              <div key={menu.label} className="relative group">
                <button
                  type="button"
                  className="flex items-center py-5 text-sm font-medium text-muted-foreground hover:text-foreground group-hover:text-foreground group-focus-within:text-foreground transition-colors"
                >
                  {menu.label}
                  <ChevronDown className="h-3.5 w-3.5 ml-1 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-0.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                  <div
                    className={`bg-popover border border-border rounded-2xl shadow-xl p-4 max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain ${
                      menu.wide ? "w-[700px] grid grid-cols-2 gap-x-4 gap-y-1" : "w-[340px] space-y-1"
                    }`}
                  >
                    {menu.items.map((item) => (
                      <MenuEntry key={item.name} item={item} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About Us
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/download"
              className="inline-flex items-center h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/85 transition-colors"
            >
              Get PennyTree Technologies
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 -mr-2 text-foreground"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
            <div className="flex flex-col gap-1">
              {menus.map((menu) => (
                <div key={menu.label}>
                  <button
                    type="button"
                    onClick={() => setMobileMenu((m) => (m === menu.label ? null : menu.label))}
                    aria-expanded={mobileMenu === menu.label}
                    className="flex items-center justify-between w-full py-3 text-sm font-medium text-foreground"
                  >
                    {menu.label}
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileMenu === menu.label ? "rotate-180" : ""}`} />
                  </button>
                  {mobileMenu === menu.label && (
                    <div className="pl-2 pb-2 space-y-1">
                      {menu.items.map((item) =>
                        item.links ? (
                          <div key={item.name} className="py-1">
                            <p className="flex items-center gap-2 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              {item.name}
                            </p>
                            {item.links.map((l) => (
                              <Link
                                key={l.name}
                                to={l.href}
                                onClick={close}
                                className="flex items-center gap-2.5 py-2 pl-2 text-sm text-foreground/80 hover:text-foreground"
                              >
                                {l.icon}
                                {l.name}
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <Link
                            key={item.name}
                            to={item.href!}
                            onClick={close}
                            className="flex items-center gap-2.5 py-2 text-sm text-foreground/80 hover:text-foreground"
                          >
                            {item.icon}
                            {item.name}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/about" onClick={close} className="py-3 text-sm font-medium text-foreground">
                About Us
              </Link>
              <div className="flex flex-col gap-3 pt-3">
                <ThemeToggle className="justify-center" />
                <Link
                  to="/download"
                  onClick={close}
                  className="inline-flex items-center justify-center h-11 rounded-full bg-primary text-primary-foreground text-sm font-medium"
                >
                  Get PennyTree Technologies
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
