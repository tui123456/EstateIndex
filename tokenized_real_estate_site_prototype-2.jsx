import React, { useMemo, useState, useCallback } from "react";
import {
  Search, ShieldCheck, Building2, FileText, BarChart3, Globe2,
  ArrowRight, CheckCircle2, AlertTriangle, Layers3, Users, LockKeyhole,
  LineChart, BookOpen, SlidersHorizontal, X, ChevronDown, MapPin,
  TrendingUp, ExternalLink, Menu, Mail, Twitter, Linkedin, Youtube,
  ArrowUpRight, Star, Filter, LayoutGrid, List, Plus, Clock, Eye,
  Download, Send, ChevronRight, Zap, Shield, Globe
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PROPERTIES = [
  {
    id: 1,
    name: "Dubai Marina Rental Apartment",
    location: "Dubai, UAE",
    flag: "🇦🇪",
    yield: "7.2%",
    min: "$500",
    type: "Residential",
    token: "SPV equity interest",
    liquidity: "Issuer resale + secondary",
    verification: "Documents reviewed",
    risk: "Medium",
    blockchain: "Ethereum",
    legalStructure: "SPV / LLC",
    rights: ["Rental income", "Sale proceeds", "Voting on major decisions"],
    country: "UAE",
    apyRange: "6–8%",
    description: "A fully furnished marina-view apartment generating 7.2% net yield through a regulated SPV structure. Tenanted 11/12 months per year.",
  },
  {
    id: 2,
    name: "Swiss Commercial Property Fund",
    location: "Zurich, Switzerland",
    flag: "🇨🇭",
    yield: "5.8%",
    min: "$10,000",
    type: "Commercial",
    token: "Fund share",
    liquidity: "Limited redemption window",
    verification: "Legally reviewed",
    risk: "Low-medium",
    blockchain: "Polygon",
    legalStructure: "Collective Investment",
    rights: ["Fund income", "NAV exposure", "Quarterly reports"],
    country: "Switzerland",
    apyRange: "5–6%",
    description: "FINMA-regulated fund investing in Zurich prime commercial properties. Quarterly liquidity windows with legal opinion provided.",
  },
  {
    id: 3,
    name: "US Rental Home Portfolio",
    location: "Texas, US",
    flag: "🇺🇸",
    yield: "8.4%",
    min: "$100",
    type: "Rental portfolio",
    token: "Revenue share",
    liquidity: "Internal marketplace",
    verification: "Listed only",
    risk: "High",
    blockchain: "Algorand",
    legalStructure: "Revenue sharing agreement",
    rights: ["Rental cash flow", "No direct title", "Platform-dependent resale"],
    country: "US",
    apyRange: "8–10%",
    description: "Diversified Texan single-family rental portfolio with automated rent distribution. No direct title — review all terms carefully.",
  },
  {
    id: 4,
    name: "Amsterdam Canal House",
    location: "Amsterdam, Netherlands",
    flag: "🇳🇱",
    yield: "4.9%",
    min: "$250",
    type: "Residential",
    token: "Bond-like token",
    liquidity: "Secondary market",
    verification: "Legally reviewed",
    risk: "Low",
    blockchain: "Stellar",
    legalStructure: "Dutch BV / Regulated",
    rights: ["Fixed coupon", "Principal repayment", "No title"],
    country: "Netherlands",
    apyRange: "4–6%",
    description: "Historic canal property in the UNESCO district. Debt-structured token offering fixed 4.9% annual coupon with capital protection at maturity.",
  },
  {
    id: 5,
    name: "Singapore Grade-A Office",
    location: "Singapore",
    flag: "🇸🇬",
    yield: "6.1%",
    min: "$5,000",
    type: "Commercial",
    token: "REIT-like token",
    liquidity: "Licensed exchange",
    verification: "Legally reviewed",
    risk: "Low-medium",
    blockchain: "Hedera",
    legalStructure: "CIS (MAS regulated)",
    rights: ["Dividend income", "NAV exposure", "Voting"],
    country: "Singapore",
    apyRange: "5–7%",
    description: "Prime Grade-A CBD office building structured as a MAS-regulated CIS. Full legal documentation and quarterly audited accounts available.",
  },
  {
    id: 6,
    name: "Madrid Mixed-Use Development",
    location: "Madrid, Spain",
    flag: "🇪🇸",
    yield: "9.1%",
    min: "$200",
    type: "Development",
    token: "Profit participation",
    liquidity: "Project exit only",
    verification: "Documents reviewed",
    risk: "High",
    blockchain: "Ethereum",
    legalStructure: "Spanish SL / SPV",
    rights: ["Development profit share", "No income until completion", "Exit dependent"],
    country: "Spain",
    apyRange: "8–10%",
    description: "Pre-sale development opportunity with projected 9.1% IRR on completion. Capital locked until project exit — high risk, high upside.",
  },
];

const COMPANIES = [
  {
    id: 1,
    name: "Reental",
    region: "Spain, LatAm, US",
    focus: "Residential rental income",
    assets: 28,
    status: "Company documents reviewed",
    kyb: true,
    country: "Spain",
    type: "Property issuer",
    founded: "2021",
    description: "Leading Spanish tokenization platform with regulated SPV structures and a secondary marketplace.",
  },
  {
    id: 2,
    name: "RealT",
    region: "US",
    focus: "Rental properties",
    assets: 160,
    status: "Listed / public data",
    kyb: false,
    country: "US",
    type: "Property issuer",
    founded: "2019",
    description: "Pioneer US fractional real estate platform. Revenue-share token model, Ethereum-based, Gnosis chain settlement.",
  },
  {
    id: 3,
    name: "Brickken",
    region: "EU",
    focus: "Tokenization infrastructure",
    assets: 14,
    status: "Issuer profile pending",
    kyb: false,
    country: "Spain",
    type: "Tech provider",
    founded: "2020",
    description: "End-to-end tokenization SaaS for asset owners and developers. Handles smart contract issuance, compliance and investor onboarding.",
  },
  {
    id: 4,
    name: "Tokeny Solutions",
    region: "EU, Global",
    focus: "Compliance infrastructure",
    assets: 40,
    status: "Company documents reviewed",
    kyb: true,
    country: "Luxembourg",
    type: "Tech provider",
    founded: "2017",
    description: "Luxembourg-based tokenization layer for regulated securities. Powers multiple real estate issuers across Europe.",
  },
  {
    id: 5,
    name: "Lofty AI",
    region: "US",
    focus: "Rental properties",
    assets: 142,
    status: "Legally reviewed",
    kyb: true,
    country: "US",
    type: "Property issuer",
    founded: "2018",
    description: "US fractional real estate marketplace with Algorand-based tokens and internal secondary trading. Minimum $50.",
  },
  {
    id: 6,
    name: "EstateProtocol",
    region: "Global",
    focus: "Protocol layer",
    assets: 0,
    status: "Listed only",
    kyb: false,
    country: "Cayman Islands",
    type: "Tech provider",
    founded: "2022",
    description: "Open-source smart contract protocol for real estate tokenization. Licensing to property developers globally.",
  },
];

const BLOG_POSTS = [
  { id: 1, category: "Legal", title: "What Do Investors Actually Own? SPVs, Revenue Share and Bonds Explained", author: "Editorial Team", date: "May 8, 2026", readTime: "9 min", views: 4280, slug: "what-investors-own-spv-explained" },
  { id: 2, category: "Market report", title: "Tokenized Real Estate in 2026: Which Jurisdictions Are Leading?", author: "Research Desk", date: "May 1, 2026", readTime: "14 min", views: 6102, slug: "tokenized-real-estate-jurisdictions-2026" },
  { id: 3, category: "Interview", title: "A Lawyer Explains: Why Most Token Structures Don't Give You Property Title", author: "Legal Desk", date: "Apr 24, 2026", readTime: "11 min", views: 3490, slug: "token-structure-property-title-lawyer" },
  { id: 4, category: "Guide", title: "Minimum Investment Sizes Across 12 Platforms: A 2026 Comparison", author: "Editorial Team", date: "Apr 18, 2026", readTime: "7 min", views: 5871, slug: "minimum-investment-comparison-2026" },
  { id: 5, category: "Legal", title: "Regulation Roundup: UAE, EU and Singapore Frameworks for Real Estate Tokens", author: "Research Desk", date: "Apr 12, 2026", readTime: "12 min", views: 2904, slug: "regulation-uae-eu-singapore" },
  { id: 6, category: "Guide", title: "How to Read a Tokenized Property Due Diligence Summary", author: "Editorial Team", date: "Apr 5, 2026", readTime: "8 min", views: 3215, slug: "how-to-read-due-diligence" },
];

const COUNTRIES = ["All", "UAE", "Switzerland", "US", "Netherlands", "Singapore", "Spain", "Luxembourg"];
const PROPERTY_TYPES = ["All", "Residential", "Commercial", "Rental portfolio", "Development"];
const APY_RANGES = ["All", "4–6%", "5–7%", "6–8%", "8–10%"];
const MIN_INVESTMENTS = ["All", "< $500", "$500–$5,000", "$5,000+"];
const COMPANY_TYPES = ["All", "Property issuer", "Tech provider"];
const BLOG_CATEGORIES = ["All", "Legal", "Market report", "Interview", "Guide"];

// ─── UTILITY COMPONENTS ──────────────────────────────────────────────────────

function Badge({ children, tone = "default", size = "sm" }) {
  const tones = {
    default: "bg-stone-100 text-stone-600 border-stone-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    blue: "bg-sky-50 text-sky-700 border-sky-200",
    red: "bg-red-50 text-red-700 border-red-200",
    dark: "bg-stone-950 text-white border-stone-950",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };
  const sizes = { xs: "px-2 py-0.5 text-[10px]", sm: "px-2.5 py-1 text-xs" };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border font-medium ${tones[tone]} ${sizes[size]}`}>
      {children}
    </span>
  );
}

function RiskBadge({ risk }) {
  const map = { Low: "green", "Low-medium": "blue", Medium: "amber", High: "red" };
  return <Badge tone={map[risk] || "default"}>Risk: {risk}</Badge>;
}

function VerifBadge({ v }) {
  if (v === "Legally reviewed") return <Badge tone="green"><ShieldCheck size={11} /> Legally reviewed</Badge>;
  if (v === "Documents reviewed") return <Badge tone="blue"><FileText size={11} /> Docs reviewed</Badge>;
  return <Badge tone="amber"><AlertTriangle size={11} /> Listed only</Badge>;
}

function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-stone-500 shadow-sm">
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, text, align = "center" }) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-stone-950 md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-7 text-stone-500">{text}</p>}
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
      <div className="font-display text-3xl font-bold tracking-tight text-stone-950">{value}</div>
      <div className="mt-1 text-sm text-stone-500">{label}</div>
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" onClick={onClose}>
      <div className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm" />
      <div
        className="relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border border-stone-200 bg-white shadow-2xl md:max-w-2xl md:rounded-3xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
          <h3 className="font-display text-xl font-bold text-stone-950">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1.5 hover:bg-stone-100 transition"><X size={18} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ─── PROPERTY DETAIL MODAL ───────────────────────────────────────────────────

function PropertyDetailModal({ property, open, onClose }) {
  if (!property) return null;
  const tabs = ["Overview", "Legal card", "Rights", "Documents"];
  const [tab, setTab] = useState("Overview");
  return (
    <Modal open={open} onClose={onClose} title={property.name}>
      <div className="flex gap-1 rounded-2xl bg-stone-100 p-1 mb-6">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 rounded-xl py-2 text-sm font-medium transition ${tab === t ? "bg-white shadow-sm text-stone-950" : "text-stone-500"}`}>{t}</button>
        ))}
      </div>
      {tab === "Overview" && (
        <div className="space-y-4">
          <p className="text-stone-600 leading-relaxed">{property.description}</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Location", `${property.flag} ${property.location}`],
              ["Expected yield", property.yield],
              ["Min investment", property.min],
              ["Token type", property.token],
              ["Blockchain", property.blockchain],
              ["Liquidity", property.liquidity],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-stone-200 p-3">
                <div className="text-xs text-stone-400">{k}</div>
                <div className="mt-1 text-sm font-semibold text-stone-950">{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "Legal card" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3"><VerifBadge v={property.verification} /><span className="text-sm text-stone-500">Verification status</span></div>
          <div className="rounded-2xl border border-stone-200 p-4 space-y-3">
            {[["Legal structure", property.legalStructure], ["Country", property.country], ["Verification level", property.verification]].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm"><span className="text-stone-500">{k}</span><span className="font-semibold text-stone-950">{v}</span></div>
            ))}
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
            <div className="flex gap-3"><AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-900 leading-relaxed">Projected yield is not guaranteed. Secondary resale depends on platform demand, transfer restrictions and market liquidity. This is not investment advice.</p>
            </div>
          </div>
        </div>
      )}
      {tab === "Rights" && (
        <div className="space-y-3">
          <p className="text-sm text-stone-500 mb-4">Tokenized rights linked to the asset structure — not automatic direct title ownership.</p>
          {property.rights.map(r => (
            <div key={r} className="flex items-center gap-3 rounded-xl border border-stone-200 p-3 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0" />{r}</div>
          ))}
        </div>
      )}
      {tab === "Documents" && (
        <div className="space-y-3">
          {["Offering memorandum", "Legal opinion", "Inspection report", "Appraisal", "KYB summary"].map(doc => (
            <div key={doc} className="flex items-center justify-between rounded-xl border border-stone-200 p-3">
              <div className="flex items-center gap-3"><FileText size={16} className="text-stone-400" /><span className="text-sm font-medium text-stone-950">{doc}</span></div>
              <button className="flex items-center gap-1 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-medium text-white"><Download size={12} /> Download</button>
            </div>
          ))}
        </div>
      )}
      <div className="mt-6 flex gap-3">
        <button className="flex-1 rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center justify-center gap-2"><Send size={14} /> Request more info</button>
        <button className="flex-1 rounded-2xl border border-stone-300 px-4 py-3 text-sm font-semibold text-stone-950 hover:bg-stone-50 transition">Compare</button>
      </div>
    </Modal>
  );
}

// ─── SUBMIT MODAL ─────────────────────────────────────────────────────────────

function SubmitModal({ open, onClose, type }) {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  if (!open) return null;
  const label = type === "property" ? "Submit Property" : "Submit Company";
  const fields = type === "property"
    ? [["Property name", "text", "e.g. Dubai Marina Apartment"], ["Location / country", "text", "e.g. Dubai, UAE"], ["Expected APY", "text", "e.g. 7.2%"], ["Minimum investment", "text", "e.g. $500"], ["Legal structure", "text", "e.g. SPV, Fund, Revenue share"], ["Your email", "email", "contact@yourcompany.com"]]
    : [["Company name", "text", "e.g. RealT"], ["Country of registration", "text", "e.g. United States"], ["Company type", "text", "Property issuer / Tech provider / Developer"], ["Website", "url", "https://yourcompany.com"], ["Contact email", "email", "contact@yourcompany.com"], ["Brief description", "text", "What does your company do?"]];
  return (
    <Modal open={open} onClose={() => { setStep(1); setSent(false); onClose(); }} title={label}>
      {sent ? (
        <div className="py-8 text-center">
          <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-4" />
          <h4 className="font-display text-xl font-bold text-stone-950 mb-2">Submission received</h4>
          <p className="text-stone-500 text-sm">Our team will review your submission and reach out within 3–5 business days for KYB verification.</p>
          <button onClick={() => { setStep(1); setSent(false); onClose(); }} className="mt-6 rounded-full bg-stone-950 px-6 py-2.5 text-sm font-medium text-white">Close</button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-stone-500">All submissions go through a KYB review before being listed. Fields marked are required.</p>
          {fields.map(([label, type, placeholder]) => (
            <div key={label}>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">{label} *</label>
              <input type={type} placeholder={placeholder}
                className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-950 placeholder-stone-400 focus:border-stone-400 focus:outline-none transition" />
            </div>
          ))}
          <button onClick={() => setSent(true)} className="w-full rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition">Submit for review</button>
        </div>
      )}
    </Modal>
  );
}

// ─── COMPANY DETAIL MODAL ────────────────────────────────────────────────────

function CompanyDetailModal({ company, open, onClose }) {
  if (!company) return null;
  return (
    <Modal open={open} onClose={onClose} title={company.name}>
      <div className="space-y-5">
        <p className="text-stone-600 leading-relaxed">{company.description}</p>
        <div className="grid grid-cols-2 gap-3">
          {[["Region", company.region], ["Type", company.type], ["Assets listed", company.assets], ["Founded", company.founded], ["Country", company.country], ["KYB verified", company.kyb ? "Yes" : "No"]].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-stone-200 p-3">
              <div className="text-xs text-stone-400">{k}</div>
              <div className="mt-1 text-sm font-semibold text-stone-950">{String(v)}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-stone-200 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {company.kyb ? <ShieldCheck size={16} className="text-emerald-500" /> : <AlertTriangle size={16} className="text-amber-500" />}
            <span className="text-sm font-medium text-stone-950">{company.status}</span>
          </div>
          {company.kyb && <Badge tone="green">KYB passed</Badge>}
        </div>
        <div className="flex gap-3">
          <button className="flex-1 rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center justify-center gap-2"><Send size={14} /> Contact issuer</button>
          <button className="flex items-center gap-1.5 rounded-2xl border border-stone-300 px-4 py-3 text-sm font-semibold hover:bg-stone-50 transition"><ExternalLink size={14} /> Website</button>
        </div>
      </div>
    </Modal>
  );
}

// ─── BLOG POST MODAL ──────────────────────────────────────────────────────────

function BlogPostModal({ post, open, onClose }) {
  if (!post) return null;
  return (
    <Modal open={open} onClose={onClose} title={post.title}>
      <div className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Badge tone="indigo">{post.category}</Badge>
          <span className="text-xs text-stone-400">{post.date}</span>
          <span className="text-xs text-stone-400 flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
          <span className="text-xs text-stone-400 flex items-center gap-1"><Eye size={11} /> {post.views.toLocaleString()} views</span>
        </div>
        <div className="h-40 rounded-2xl bg-gradient-to-br from-stone-100 via-stone-50 to-white border border-stone-200" />
        <p className="text-sm text-stone-500 leading-relaxed">This is a preview. The full article is available on the platform's knowledge base — covering legal structures, investor rights, regulatory frameworks and market data from 17 jurisdictions.</p>
        <div className="rounded-xl bg-stone-950 p-4 text-white text-sm">
          <div className="text-stone-400 text-xs uppercase tracking-wider mb-2">From this article</div>
          <p className="leading-relaxed">Tokenized real estate structures vary significantly by jurisdiction. Understanding what the investor actually receives — revenue share vs. equity vs. bond — is the first question any due diligence process should answer.</p>
        </div>
        <button className="w-full rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center justify-center gap-2"><ArrowUpRight size={14} /> Read full article</button>
      </div>
    </Modal>
  );
}

// ─── PROPERTY CARD ────────────────────────────────────────────────────────────

function PropertyCard({ item, onView }) {
  return (
    <div className="group flex flex-col rounded-3xl border border-stone-200 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200">
      <div className="h-28 rounded-t-3xl bg-gradient-to-br from-stone-100 via-stone-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-20">{item.flag}</div>
        <div className="absolute top-3 right-3"><VerifBadge v={item.verification} /></div>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display font-bold text-stone-950">{item.name}</h3>
            <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5"><MapPin size={10} /> {item.location}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-sm mb-4">
          <div className="rounded-xl bg-stone-50 p-2.5"><div className="text-xs text-stone-400">Yield</div><div className="font-bold text-emerald-600">{item.yield}</div></div>
          <div className="rounded-xl bg-stone-50 p-2.5"><div className="text-xs text-stone-400">Minimum</div><div className="font-bold text-stone-950">{item.min}</div></div>
          <div className="rounded-xl bg-stone-50 p-2.5"><div className="text-xs text-stone-400">Token</div><div className="font-semibold text-stone-950 text-xs leading-tight">{item.token}</div></div>
          <div className="rounded-xl bg-stone-50 p-2.5"><div className="text-xs text-stone-400">Blockchain</div><div className="font-semibold text-stone-950 text-xs">{item.blockchain}</div></div>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4"><RiskBadge risk={item.risk} /><Badge>{item.type}</Badge></div>
        <button
          onClick={() => onView(item)}
          className="mt-auto w-full rounded-2xl bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center justify-center gap-2"
        >
          View details <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─── COMPANY CARD ─────────────────────────────────────────────────────────────

function CompanyCard({ company, onView }) {
  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col">
      <div className="flex items-start gap-3 mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-600 font-bold text-lg shrink-0">
          {company.name[0]}
        </div>
        <div>
          <h3 className="font-display font-bold text-stone-950">{company.name}</h3>
          <p className="text-xs text-stone-500">{company.type}</p>
        </div>
        {company.kyb && <div className="ml-auto"><Badge tone="green"><ShieldCheck size={10} /> KYB</Badge></div>}
      </div>
      <p className="text-sm text-stone-500 leading-relaxed mb-4 flex-1">{company.focus}</p>
      <div className="space-y-2 text-sm mb-4">
        <div className="flex justify-between"><span className="text-stone-400">Region</span><span className="font-medium text-stone-950">{company.region}</span></div>
        <div className="flex justify-between"><span className="text-stone-400">Assets listed</span><span className="font-medium text-stone-950">{company.assets}</span></div>
        <div className="flex justify-between items-center"><span className="text-stone-400">Status</span>
          <span className={`text-xs font-medium ${company.kyb ? "text-emerald-600" : "text-amber-600"}`}>{company.status}</span>
        </div>
      </div>
      <button onClick={() => onView(company)} className="w-full rounded-2xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-950 hover:bg-stone-50 transition flex items-center justify-center gap-2">
        View profile <ArrowRight size={14} />
      </button>
    </div>
  );
}

// ─── BLOG CARD ───────────────────────────────────────────────────────────────

function BlogCard({ post, onView }) {
  const catColors = { Legal: "indigo", "Market report": "blue", Interview: "green", Guide: "amber" };
  return (
    <div onClick={() => onView(post)} className="group cursor-pointer rounded-3xl border border-stone-200 bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200">
      <div className="h-32 rounded-2xl bg-gradient-to-br from-stone-100 to-stone-50 border border-stone-100 mb-4" />
      <Badge tone={catColors[post.category] || "default"}>{post.category}</Badge>
      <h3 className="font-display font-bold text-stone-950 mt-3 leading-snug group-hover:text-stone-600 transition">{post.title}</h3>
      <div className="mt-3 flex items-center gap-3 text-xs text-stone-400">
        <span>{post.author}</span>
        <span>·</span>
        <span className="flex items-center gap-1"><Clock size={10} /> {post.readTime}</span>
        <span>·</span>
        <span className="flex items-center gap-1"><Eye size={10} /> {post.views.toLocaleString()}</span>
      </div>
      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-stone-950 group-hover:gap-2 transition-all">Read article <ArrowRight size={12} /></div>
    </div>
  );
}

// ─── FILTER BAR ───────────────────────────────────────────────────────────────

function FilterBar({ filters, active, onChange, label }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider hidden md:block">{label}</span>
      {filters.map(f => (
        <button key={f} onClick={() => onChange(f)}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${active === f ? "border-stone-950 bg-stone-950 text-white" : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"}`}>
          {f}
        </button>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function TokenizedRealEstatePrototype() {
  // nav
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("properties");

  // modals
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [submitType, setSubmitType] = useState(null); // 'property' | 'company'

  // search & filters
  const [propSearch, setPropSearch] = useState("");
  const [propCountry, setPropCountry] = useState("All");
  const [propType, setPropType] = useState("All");
  const [propApy, setPropApy] = useState("All");

  const [compSearch, setCompSearch] = useState("");
  const [compCountry, setCompCountry] = useState("All");
  const [compType, setCompType] = useState("All");

  const [blogSearch, setBlogSearch] = useState("");
  const [blogCat, setBlogCat] = useState("All");

  // newsletter
  const [newsletter, setNewsletter] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const scrollTo = useCallback((id) => {
    setActiveSection(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // filtering
  const filteredProps = useMemo(() => PROPERTIES.filter(p => {
    const q = propSearch.toLowerCase();
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
    const matchC = propCountry === "All" || p.country === propCountry;
    const matchT = propType === "All" || p.type === propType;
    const matchA = propApy === "All" || p.apyRange === propApy;
    return matchQ && matchC && matchT && matchA;
  }), [propSearch, propCountry, propType, propApy]);

  const filteredCompanies = useMemo(() => COMPANIES.filter(c => {
    const q = compSearch.toLowerCase();
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.focus.toLowerCase().includes(q);
    const matchC = compCountry === "All" || c.country === compCountry;
    const matchT = compType === "All" || c.type === compType;
    return matchQ && matchC && matchT;
  }), [compSearch, compCountry, compType]);

  const filteredPosts = useMemo(() => BLOG_POSTS.filter(p => {
    const q = blogSearch.toLowerCase();
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q);
    const matchC = blogCat === "All" || p.category === blogCat;
    return matchQ && matchC;
  }), [blogSearch, blogCat]);

  const navLinks = [
    { id: "properties", label: "Properties" },
    { id: "companies", label: "Companies" },
    { id: "providers", label: "Providers" },
    { id: "blog", label: "Blog" },
    { id: "verification", label: "Verification" },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-950" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      <style>{`
        .font-display { font-family: 'Georgia', 'Times New Roman', serif; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeup { animation: fadeUp 0.5s ease forwards; }
        .delay-1 { animation-delay: 0.1s; opacity: 0; }
        .delay-2 { animation-delay: 0.2s; opacity: 0; }
        .delay-3 { animation-delay: 0.3s; opacity: 0; }
      `}</style>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#hero" onClick={() => scrollTo("hero")} className="flex items-center gap-3 hover:opacity-80 transition">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-950 text-white">
              <Building2 size={17} />
            </div>
            <div>
              <div className="font-display font-bold tracking-tight text-stone-950">EstateIndex</div>
              <div className="text-[10px] text-stone-500 leading-none">Tokenized real estate database</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeSection === id ? "bg-stone-950 text-white" : "text-stone-600 hover:bg-stone-100"}`}>
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { setSubmitType("property"); }}
              className="hidden rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 transition md:block">
              Submit property
            </button>
            <button
              onClick={() => setSubmitType("company")}
              className="rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 transition">
              Submit company
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl p-2 hover:bg-stone-100 transition md:hidden">
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-stone-100 bg-white px-6 py-4 space-y-1 md:hidden">
            {navLinks.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium text-stone-600 hover:bg-stone-50">{label}</button>
            ))}
            <button onClick={() => { setSubmitType("property"); setMenuOpen(false); }} className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium text-stone-600 hover:bg-stone-50">Submit property</button>
          </div>
        )}
      </header>

      <main>
        {/* ── HERO ── */}
        <section id="hero" className="relative overflow-hidden border-b border-stone-200 bg-white">
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-100/60 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-sky-100/60 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
              <div className="animate-fadeup">
                <Badge tone="dark"><Zap size={11} /> Verified discovery layer for tokenized real estate</Badge>
                <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-stone-950 md:text-7xl leading-tight">
                  Compare tokenized property before you invest.
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-stone-500">
                  A public database of tokenized real estate, issuers, legal structures, risk labels and tokenization providers — built for investors, developers and analysts.
                </p>
                <div className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-stone-200 bg-white p-2.5 shadow-sm">
                  <Search className="ml-1 text-stone-400 shrink-0" size={20} />
                  <input
                    className="w-full bg-transparent text-sm outline-none text-stone-950 placeholder-stone-400"
                    placeholder="Search by country, company, asset type or legal structure"
                    onChange={e => { setPropSearch(e.target.value); scrollTo("properties"); }}
                  />
                  <button onClick={() => scrollTo("properties")} className="shrink-0 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 transition">
                    Search
                  </button>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Region", "Yield", "Min investment", "Token type", "Legal structure", "Liquidity", "Verification"].map(f => (
                    <button key={f} onClick={() => scrollTo("properties")}
                      className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 hover:border-stone-400 hover:bg-stone-50 transition flex items-center gap-1">
                      <Filter size={10} /> {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hero card */}
              <div className="animate-fadeup delay-2 rounded-[2rem] border border-stone-200 bg-stone-50 p-4 shadow-xl">
                <div className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-xs text-stone-400 uppercase tracking-wider">Featured verified issuer</div>
                      <div className="mt-1 font-display text-xl font-bold text-stone-950">Dubai income property</div>
                    </div>
                    <Badge tone="green"><ShieldCheck size={11} /> Verified</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 mb-4">
                    {[["7.2%", "Expected yield"], ["$500", "Minimum"], ["SPV", "Structure"]].map(([v, l]) => (
                      <div key={l} className="rounded-xl border border-stone-200 p-3">
                        <div className="font-display text-xl font-bold text-stone-950">{v}</div>
                        <div className="text-xs text-stone-500 mt-0.5">{l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-stone-200 p-3 mb-4">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 text-emerald-500 shrink-0" size={16} />
                      <div>
                        <div className="text-sm font-semibold text-stone-950">Legal summary available</div>
                        <p className="mt-0.5 text-xs text-stone-500 leading-relaxed">Entity, documents, rights, restrictions and risk notes reviewed before verification badge.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <button onClick={() => { setSelectedProperty(PROPERTIES[0]); }}
                      className="flex-1 rounded-2xl bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 transition">
                      View legal card
                    </button>
                    <button onClick={() => scrollTo("properties")}
                      className="flex-1 rounded-2xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-950 hover:bg-stone-50 transition">
                      Compare
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 md:grid-cols-4">
          <Stat value="142" label="Listed projects" />
          <Stat value="38" label="Verified issuers" />
          <Stat value="17" label="Jurisdictions" />
          <Stat value="52" label="Legal documents reviewed" />
        </section>

        {/* ── PROPERTIES ── */}
        <section id="properties" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
            <SectionTitle
              align="left"
              eyebrow="property database"
              title="Tokenized real estate by yield, region and structure."
              text="The core value: not just showing assets, but explaining what the investor actually receives and which risks are attached."
            />
            <div className="flex gap-2 shrink-0">
              <button onClick={() => setSubmitType("property")} className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 transition flex items-center gap-1.5"><Plus size={14} /> Submit property</button>
            </div>
          </div>

          {/* Filters */}
          <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm mb-8 space-y-3">
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="text-stone-400 shrink-0" size={18} />
              <input value={propSearch} onChange={e => setPropSearch(e.target.value)}
                placeholder="Search properties…"
                className="flex-1 text-sm bg-transparent outline-none text-stone-950 placeholder-stone-400" />
            </div>
            <div className="flex flex-wrap gap-3">
              <FilterBar filters={COUNTRIES} active={propCountry} onChange={setPropCountry} label="Country" />
            </div>
            <div className="flex flex-wrap gap-3">
              <FilterBar filters={PROPERTY_TYPES} active={propType} onChange={setPropType} label="Type" />
            </div>
          </div>

          {filteredProps.length === 0 ? (
            <div className="py-16 text-center text-stone-400">No properties match your filters. <button className="underline" onClick={() => { setPropSearch(""); setPropCountry("All"); setPropType("All"); setPropApy("All"); }}>Clear filters</button></div>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              {filteredProps.map(item => <PropertyCard key={item.id} item={item} onView={setSelectedProperty} />)}
            </div>
          )}
        </section>

        {/* ── VERIFICATION ── */}
        <section id="verification" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionLabel><ShieldCheck size={13} /> Verification layer</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-stone-950 md:text-5xl leading-tight">Every listing gets a clear legal and risk card.</h2>
              <p className="mt-5 text-base leading-7 text-stone-500">The platform avoids saying "safe investment". It says what has been checked, what remains unverified and where professional advice is needed.</p>
              <div className="mt-8 space-y-3">
                {["Company identity and beneficial ownership", "Property owner and issuer entity", "Investor rights and token rights", "Transfer restrictions and liquidity", "Documents reviewed and review date"].map(item => (
                  <div key={item} className="flex items-center gap-3 text-sm text-stone-700 rounded-xl border border-stone-100 bg-stone-50 p-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={16} /> {item}
                  </div>
                ))}
              </div>
              <button onClick={() => setSelectedProperty(PROPERTIES[0])} className="mt-8 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center gap-2">
                View example legal card <ArrowRight size={14} />
              </button>
            </div>
            <div className="rounded-[2rem] border border-stone-200 bg-stone-50 p-5">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-xs text-stone-400 uppercase tracking-wider">Legal verification card</div>
                    <h3 className="mt-1 font-display text-xl font-bold text-stone-950">{PROPERTIES[0].name}</h3>
                  </div>
                  <Badge tone="green">Updated May 2026</Badge>
                </div>
                <div className="grid gap-3 md:grid-cols-2 mb-5">
                  {[["Legal entity", "Issuer / SPV reviewed"], ["Investor receives", "Economic rights"], ["Direct title", "No"], ["Documents", "5 files reviewed"]].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-stone-200 p-3">
                      <div className="text-xs text-stone-400">{k}</div>
                      <div className="mt-1 text-sm font-semibold text-stone-950">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 mb-5">
                  <div className="flex gap-2.5"><AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-900 leading-relaxed">Projected yield is not guaranteed. Secondary resale depends on platform demand, restrictions and market liquidity.</p>
                  </div>
                </div>
                <button onClick={() => setSelectedProperty(PROPERTIES[0])} className="w-full rounded-2xl bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center justify-center gap-2">
                  <Download size={14} /> Download due diligence summary
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison table */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle eyebrow="comparison tool" title="Two assets can both be called tokenized real estate — and legally mean different things."
            text="The comparison table makes the difference visible for investors, journalists, partners and potential issuers." />
          <div className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-950 text-white">
                  <tr>
                    {["Metric", "Dubai apartment", "Swiss fund", "US rental portfolio"].map(h => <th key={h} className="px-5 py-4 font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Region", "UAE", "Switzerland", "US"],
                    ["Expected yield", "7.2%", "5.8%", "8.4%"],
                    ["Token type", "SPV equity", "Fund share", "Revenue share"],
                    ["Direct title", "No", "No", "No"],
                    ["Secondary resale", "Available", "Limited", "Internal"],
                    ["Legal docs", "Reviewed", "Legally reviewed", "Public data only"],
                    ["Blockchain", "Ethereum", "Polygon", "Algorand"],
                    ["KYB verified", "✓", "✓", "–"],
                  ].map(row => (
                    <tr key={row[0]} className="border-t border-stone-100 hover:bg-stone-50 transition">
                      <td className="px-5 py-3 font-medium text-stone-950">{row[0]}</td>
                      {row.slice(1).map((cell, i) => <td key={i} className="px-5 py-3 text-stone-600">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── COMPANIES ── */}
        <section id="companies" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
              <SectionTitle align="left" eyebrow="company directory"
                title="Directory of issuers, developers and tokenization providers."
                text="Business owners can see peers, submit their company, request verification and receive qualified inbound interest." />
              <button onClick={() => setSubmitType("company")} className="shrink-0 rounded-full bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 transition flex items-center gap-1.5">
                <Plus size={14} /> Submit company
              </button>
            </div>

            {/* Company filters */}
            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-4 mb-8 flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-2 flex-1 min-w-48">
                <Search className="text-stone-400 shrink-0" size={16} />
                <input value={compSearch} onChange={e => setCompSearch(e.target.value)}
                  placeholder="Search companies…"
                  className="flex-1 text-sm bg-transparent outline-none text-stone-950 placeholder-stone-400" />
              </div>
              <FilterBar filters={COMPANY_TYPES} active={compType} onChange={setCompType} label="Type" />
            </div>

            {filteredCompanies.length === 0 ? (
              <div className="py-16 text-center text-stone-400">No companies match. <button className="underline" onClick={() => { setCompSearch(""); setCompCountry("All"); setCompType("All"); }}>Clear</button></div>
            ) : (
              <div className="grid gap-5 md:grid-cols-3">
                {filteredCompanies.map(c => <CompanyCard key={c.id} company={c} onView={setSelectedCompany} />)}
              </div>
            )}
          </div>
        </section>

        {/* ── PROVIDERS ── */}
        <section id="providers" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle eyebrow="tokenization providers"
            title="The infrastructure layer: companies that help tokenize assets."
            text="Tech companies enabling property tokenization — from smart contract issuance to compliance and investor onboarding." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {COMPANIES.filter(c => c.type === "Tech provider").map(c => <CompanyCard key={c.id} company={c} onView={setSelectedCompany} />)}
          </div>
          <div className="mt-10 rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center">
            <Zap size={32} className="text-stone-300 mx-auto mb-4" />
            <h3 className="font-display text-xl font-bold text-stone-950 mb-2">Are you a tokenization tech provider?</h3>
            <p className="text-sm text-stone-500 mb-5 max-w-md mx-auto">Get listed in the provider directory. Reach property owners and developers actively looking for tokenization infrastructure.</p>
            <button onClick={() => setSubmitType("company")} className="rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition inline-flex items-center gap-2">
              <Plus size={14} /> Submit your company
            </button>
          </div>
        </section>

        {/* ── BLOG ── */}
        <section id="blog" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
              <SectionTitle align="left" eyebrow="knowledge base"
                title="Education layer for investors and market proof for issuers."
                text="Not just SEO content — the trust layer explaining ownership, SPVs, payout mechanics, risks and regulation." />
            </div>

            {/* Blog filters */}
            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-4 mb-8 flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-2 flex-1 min-w-48">
                <Search className="text-stone-400 shrink-0" size={16} />
                <input value={blogSearch} onChange={e => setBlogSearch(e.target.value)}
                  placeholder="Search articles…"
                  className="flex-1 text-sm bg-transparent outline-none text-stone-950 placeholder-stone-400" />
              </div>
              <FilterBar filters={BLOG_CATEGORIES} active={blogCat} onChange={setBlogCat} label="Category" />
            </div>

            {/* Content types */}
            <div className="grid gap-5 md:grid-cols-4 mb-12">
              {[[BookOpen, "Start here", "What is tokenized real estate? What do you actually own?", () => setBlogCat("Guide")],
                [Globe2, "Regional guides", "UAE, Switzerland, EU, US, Singapore and UK.", () => scrollTo("blog")],
                [FileText, "Legal interviews", "Lawyers explain structure, rights and restrictions.", () => setBlogCat("Interview")],
                [BarChart3, "Market reports", "Jurisdiction comparison, liquidity, issuer rankings.", () => setBlogCat("Market report")],
              ].map(([Icon, title, text, action]) => (
                <button key={title} onClick={action} className="rounded-3xl border border-stone-200 bg-stone-50 p-5 text-left hover:bg-stone-100 hover:border-stone-300 transition hover:-translate-y-0.5">
                  <Icon className="text-stone-600" size={20} />
                  <h3 className="mt-4 font-display font-bold text-stone-950">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-stone-500">{text}</p>
                  <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-stone-950">Browse <ChevronRight size={12} /></div>
                </button>
              ))}
            </div>

            {filteredPosts.length === 0 ? (
              <div className="py-12 text-center text-stone-400">No articles match. <button className="underline" onClick={() => { setBlogSearch(""); setBlogCat("All"); }}>Clear filters</button></div>
            ) : (
              <div className="grid gap-5 md:grid-cols-3">
                {filteredPosts.map(post => <BlogCard key={post.id} post={post} onView={setSelectedPost} />)}
              </div>
            )}
          </div>
        </section>

        {/* ── CTA for issuers ── */}
        <section className="bg-stone-950 py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
            <div>
              <Badge><Globe size={11} /> For issuers and property owners</Badge>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl leading-tight">Get discovered by investors, analysts and partners through a verified profile.</h2>
              <p className="mt-5 text-stone-400">Submit a company, asset or tokenization solution. The platform turns complex legal and financial information into a clear investor-facing profile.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => setSubmitType("company")} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-950 hover:bg-stone-100 transition">Submit company</button>
                <button onClick={() => setSubmitType("property")} className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10 transition">Submit property</button>
                <button className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10 transition">Request verification</button>
              </div>
            </div>
            <div className="grid gap-3.5 md:grid-cols-2">
              {[[ShieldCheck, "Verified issuer profile", "KYB process and legal structure review"],
                [Layers3, "Listed assets", "Searchable property cards with all details"],
                [Users, "Qualified inbound requests", "Investors and partners discover your profile"],
                [LineChart, "Analytics dashboard", "Track profile views and enquiry conversions"],
                [LockKeyhole, "Document review status", "Transparent verification status for investors"],
                [FileText, "Market report inclusion", "Featured in jurisdiction and sector reports"],
              ].map(([Icon, label, desc]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
                  <Icon className="text-stone-400" size={20} />
                  <div className="mt-3 font-semibold text-sm">{label}</div>
                  <div className="mt-1 text-xs text-stone-500">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="border-b border-stone-200 bg-white py-14">
          <div className="mx-auto max-w-xl px-6 text-center">
            <SectionLabel><Mail size={12} /> Newsletter</SectionLabel>
            <h3 className="mt-4 font-display text-2xl font-bold text-stone-950">Market updates, new verified listings and legal guides.</h3>
            <p className="mt-3 text-sm text-stone-500">No spam. Unsubscribe any time.</p>
            {newsletterSent ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700 text-sm font-medium">
                <CheckCircle2 size={16} className="inline mr-2" /> You're subscribed. Watch your inbox.
              </div>
            ) : (
              <div className="mt-6 flex gap-2">
                <input value={newsletter} onChange={e => setNewsletter(e.target.value)}
                  placeholder="your@email.com" type="email"
                  className="flex-1 rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-400 transition" />
                <button onClick={() => newsletter && setNewsletterSent(true)}
                  className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition">
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-white px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-950 text-white"><Building2 size={14} /></div>
                <div className="font-display font-bold text-stone-950">EstateIndex</div>
              </div>
              <p className="text-sm text-stone-500 leading-relaxed">Public database of tokenized real estate opportunities, verified issuers and legal structures.</p>
              <div className="mt-4 flex gap-2">
                {[Twitter, Linkedin, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="flex h-8 w-8 items-center justify-center rounded-xl border border-stone-200 text-stone-500 hover:bg-stone-50 transition"><Icon size={14} /></a>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-4">Platform</div>
              <div className="space-y-2.5">
                {[["Properties", "properties"], ["Companies", "companies"], ["Providers", "providers"], ["Knowledge base", "blog"], ["Verification", "verification"]].map(([label, id]) => (
                  <button key={id} onClick={() => scrollTo(id)} className="block text-sm text-stone-600 hover:text-stone-950 transition">{label}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-4">Submit</div>
              <div className="space-y-2.5">
                {[["Submit property", "property"], ["Submit company", "company"]].map(([label, type]) => (
                  <button key={type} onClick={() => setSubmitType(type)} className="block text-sm text-stone-600 hover:text-stone-950 transition">{label}</button>
                ))}
                <button className="block text-sm text-stone-600 hover:text-stone-950 transition">Request verification</button>
                <button className="block text-sm text-stone-600 hover:text-stone-950 transition">Contact us</button>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-4">Legal</div>
              <div className="space-y-2.5">
                {["Disclaimer", "Privacy policy", "Terms of use", "Cookie policy"].map(l => (
                  <button key={l} className="block text-sm text-stone-600 hover:text-stone-950 transition">{l}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-stone-100 pt-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-stone-400">
            <div>© 2026 EstateIndex. Not a broker-dealer or investment advisor. Verification does not mean investment advice.</div>
            <div>All investments involve risk and may result in partial or total loss.</div>
          </div>
        </div>
      </footer>

      {/* ── MODALS ── */}
      <PropertyDetailModal property={selectedProperty} open={!!selectedProperty} onClose={() => setSelectedProperty(null)} />
      <CompanyDetailModal company={selectedCompany} open={!!selectedCompany} onClose={() => setSelectedCompany(null)} />
      <BlogPostModal post={selectedPost} open={!!selectedPost} onClose={() => setSelectedPost(null)} />
      <SubmitModal open={!!submitType} type={submitType} onClose={() => setSubmitType(null)} />
    </div>
  );
}
