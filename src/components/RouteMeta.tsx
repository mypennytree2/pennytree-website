import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://mypennytree.com";
const SITE_NAME = "PennyTree Technologies";

const DEFAULT_TITLE = "PennyTree Technologies | Grow your money with confidence";
const DEFAULT_DESCRIPTION =
  "Send money, save in 6 currencies, get loans and invest, all in one app. Powered by Penn Microfinance Bank, licensed and regulated by the CBN.";

type Meta = { title: string; description: string; noindex?: boolean };

/** Per-route search titles and descriptions. Google renders the page, so it picks these up. */
const ROUTES: Record<string, Meta> = {
  "/": { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  "/send-receive": {
    title: "Send & Receive Money",
    description: "Free, instant transfers by account number or Penntag, plus airtime, data, electricity and cable TV bill payments.",
  },
  "/accounts": {
    title: "Personal & Business Accounts",
    description: "Tailored accounts for individuals and SMEs, with invoice management, business payments and team access.",
  },
  "/vault": {
    title: "Multi-Currency Vaults: Earn up to 23% PA",
    description: "Save in Naira and 5 other currencies. Earn up to 23% per annum on eligible Naira vaults, with flexible or locked options.",
  },
  "/target-savings": {
    title: "Target Savings: Earn 15% PA",
    description: "Save toward a goal daily, weekly or monthly and earn a flat 15% per annum, with an optional permanent lock.",
  },
  "/spin-and-win": {
    title: "Spin & Win",
    description: "Three free spins every day in the PennyTree Technologies app, with prizes up to ₦777 paid straight to your wallet.",
  },
  "/loans": {
    title: "Loans",
    description: "Micro, standard and cash-backed loans with transparent terms and fast approval.",
  },
  "/invoice-discounting": {
    title: "Invoice Discounting",
    description: "Invest in vetted short-term business invoices and earn fixed returns over a defined period.",
  },
  "/private-credit": {
    title: "Private Credit: Coming Soon",
    description: "Earn predictable returns from vetted, short-term private debt. Target returns of 18% to 24% p.a. Join the waitlist.",
  },
  "/about": {
    title: "About Us",
    description: "Meet the team behind PennyTree Technologies and our mission to make modern banking accessible, secure and affordable.",
  },
  "/security": {
    title: "Security & Compliance",
    description: "Bank-grade encryption, KYC and AML checks, and a CBN microfinance bank licence through Penn Microfinance Bank.",
  },
  "/investors": {
    title: "Investors",
    description: "A regulated licence, disciplined lending and strong risk controls. Invest in Nigeria's financial inclusion future.",
  },
  "/download": {
    title: "Download the App",
    description: "Get the PennyTree Technologies app on the App Store or Google Play.",
  },
  "/terms": { title: "Terms & Conditions", description: "Terms and conditions for using PennyTree Technologies." },
  "/privacy": { title: "Privacy Policy", description: "How PennyTree Technologies collects, uses and protects your data." },
  "/loan-terms": { title: "Loan Terms", description: "Terms and conditions for PennyTree Technologies loans." },
  "/personal-vault-terms": { title: "Personal Vault Terms", description: "Terms and conditions for PennyTree Technologies personal vaults." },
  "/target-savings-terms": { title: "Target Savings Terms", description: "Terms and conditions for PennyTree Technologies Target Savings." },
  "/referall-terms": { title: "Referral Terms", description: "Terms and conditions for the PennyTree Technologies referral programme." },
  "/pos-terms": { title: "POS Terms", description: "Terms and conditions for PennyTree Technologies POS users." },
};

// Duplicate paths point search engines at one address.
const ALIASES: Record<string, string> = { "/products/loans": "/loans", "/business": "/about", "/policy": "/privacy" };

const setMeta = (selector: string, attr: "content" | "href", value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const key = ALIASES[path] ?? path;
    const known = ROUTES[key];
    // Unknown paths (404) and private guarantor links should stay out of search results.
    const meta: Meta = known ?? { title: SITE_NAME, description: DEFAULT_DESCRIPTION, noindex: true };

    const title = key === "/" || !known ? meta.title : `${meta.title} | ${SITE_NAME}`;
    const url = `${SITE_URL}${key === "/" ? "/" : key}`;

    document.title = title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (meta.noindex) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "noindex";
    } else {
      robots?.remove();
    }
  }, [pathname]);

  return null;
};

export default RouteMeta;
