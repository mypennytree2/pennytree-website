import { Link } from "react-router-dom";
import logoWhite from "@/assets/pennytree-logo-white.png";

const products = [
  { name: "Send & Receive", href: "/send-receive" },
  { name: "Accounts", href: "/accounts" },
  { name: "Multi-Currency Vaults", href: "/vault" },
  { name: "Target Savings", href: "/target-savings" },
  { name: "Spin & Win", href: "/spin-and-win" },
  { name: "Loans", href: "/loans" },
  { name: "Invoice Discounting", href: "/invoice-discounting" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Security", href: "/security" },
  { name: "Investors", href: "/investors" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Loan Terms", href: "/loan-terms" },
  { name: "Target Savings Terms", href: "/target-savings-terms" },
  { name: "Referral Terms", href: "/referall-terms" },
  { name: "POS Terms", href: "/pos-terms" },
];

const linkCls = "text-sm text-band-foreground/60 hover:text-band-foreground transition-colors";
const pillCls =
  "inline-flex items-center h-9 px-5 rounded-full bg-band-cream text-band text-sm font-semibold hover:bg-band-cream/85 transition-colors";

const Footer = () => {
  return (
    <footer className="bg-band text-band-foreground">
      <div className="container mx-auto px-4 lg:px-9 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logoWhite} alt="PennyTree Technologies Logo" className="w-7 h-8 object-contain" />
              <span className="font-display text-xl font-bold tracking-tight">PennyTree Technologies</span>
            </Link>
            <p className="text-sm leading-relaxed text-band-foreground/70 max-w-xs">
              A modern financial platform for payments, savings, business accounts, and investment opportunities.
              Licensed and regulated by the CBN.
            </p>
            <div className="flex gap-3">
              <Link to="/download" className={pillCls}>
                App Store
              </Link>
              <Link to="/download" className={pillCls}>
                Google Play
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Products</h3>
            <ul className="space-y-3">
              {products.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className={linkCls}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Company</h3>
            <ul className="space-y-3">
              {company.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className={linkCls}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-band-foreground/60">
              <li>
                <a href="mailto:support@mypennytree.com" className="hover:text-band-foreground transition-colors">
                  support@mypennytree.com
                </a>
              </li>
              <li>
                <a href="tel:+2348152846097" className="hover:text-band-foreground transition-colors">
                  +234 815 284 6097
                </a>
              </li>
              <li>No 37, Lagos Road, Epe, Lagos State</li>
            </ul>
            <div className="flex gap-4 mt-5">
              <a href="https://x.com/mypennytree" target="_blank" rel="noopener noreferrer" className={linkCls}>
                X (Twitter)
              </a>
              <a href="https://www.linkedin.com/company/pennytree-service/" target="_blank" rel="noopener noreferrer" className={linkCls}>
                LinkedIn
              </a>
              <a href="https://www.instagram.com/mypennytree" target="_blank" rel="noopener noreferrer" className={linkCls}>
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-band-foreground/10 mt-14 pt-8 flex flex-col md:flex-row justify-between gap-3">
          <p className="text-sm text-band-foreground/50">
            © {new Date().getFullYear()} PennyTree Technologies. All rights reserved.
          </p>
          <p className="text-sm text-band-foreground/50">
            Powered by Penn Microfinance Bank. Licensed and regulated by the Central Bank of Nigeria.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
