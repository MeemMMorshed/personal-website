"use client";

import { ArrowUpRight } from "lucide-react";
import { ID_THEMES, SCROLL_MASK_MOBILE, SCROLL_MASK_DESKTOP } from "../idThemes";
import { publicAsset } from "../publicAsset";

const theme = ID_THEMES.experience;

interface Transaction {
  logo?: string;
  initials?: string;
  company: string;
  role: string;
  stack: string;
  date: string;
  href: string;
  current?: boolean;
}

export const TRANSACTIONS: Transaction[] = [
  { logo: "/experience/kinaxis.png",      company: "Kinaxis",              role: "Software Engineer Intern",          stack: "Supply Chain Management",                 date: "Jan 2026 - Dec 2026", href: "https://www.linkedin.com/company/kinaxis/" },
  { logo: "/experience/canada.png",       company: "Government of Canada", role: "Automation Engineer Intern",         stack: "Environment and Climate Change Canada",   date: "May 2024 - Dec 2025", href: "https://www.linkedin.com/company/environment-canada/" },
];

function OceanLandscape() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={publicAsset("/cards/space.png")}
      alt=""
      aria-hidden
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

function CardFace({ desktop, fill, nav }: { desktop?: boolean; fill?: boolean; nav?: boolean }) {
  return (
    <div
      className={`w-full relative overflow-hidden ${fill ? "flex-1" : "flex-shrink-0"}`}
      style={!fill ? { height: desktop ? "clamp(160px, 30dvh, 300px)" : "300px" } : undefined}
    >
      <OceanLandscape />
      {desktop && <div className="absolute inset-0 bg-black/50" />}
      <div className="absolute inset-0 flex flex-col p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className={`${nav || desktop ? "text-[20px]" : "text-[12px]"} tracking-[0.35em] font-bold uppercase text-white/90 leading-none mb-1`}>
              {theme.category}
            </p>
          </div>
          <div
            className={`px-2 rounded ${nav || desktop ? "text-[16px]" : "text-[10px]"} font-bold tracking-widest uppercase`}
            style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(4px)", color: "#fca5a5" }}
          >
            2
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Transaction Row ───────────────────────────────────────────────────────────
function TransactionRow({
  logo, initials, company, role, stack, date, href, current, desktop,
}: Transaction & { desktop?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`flex items-center border-b-2 last:border-0 group active:scale-[0.98] px-3 rounded-none transition-all cursor-pointer
        ${desktop ? "py-5 gap-5" : "py-4 gap-4"}`}
      style={{ borderColor: theme.rowBorder }}
      onMouseEnter={desktop ? (e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; } : undefined}
      onMouseLeave={desktop ? (e) => { e.currentTarget.style.background = ""; } : undefined}
    >
      <div
        className={`shrink-0 overflow-hidden ${desktop ? "w-14 h-14" : "w-12 h-12"}`}
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={publicAsset(logo)} alt={company} className="w-full h-full object-contain" />
        ) : (
          <span className="w-full h-full flex items-center justify-center text-2xl font-bold text-white/90">{initials}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className={`font-semibold leading-tight truncate ${desktop ? "text-[24px]" : "text-sm"}`} style={{ color: theme.rowText }}>{company}</p>
          <span className={`text-white/30 shrink-0 ${desktop ? "text-lg" : "text-xs"}`}>·</span>
          <span
            className={`${desktop ? "text-lg" : "text-xs"} font-semibold shrink-0`}
            style={current ? { color: theme.badgeActiveFg } : { color: "rgba(255,255,255,0.4)" }}
          >{date}</span>
          <ArrowUpRight size={13} className="shrink-0 text-white/40 ml-auto" strokeWidth={2} />
        </div>
        <p className={`leading-snug truncate mt-0.5 ${desktop ? "text-[21px]" : "text-xs"}`} style={{ color: "rgba(255, 255, 255, 0.86)" }}>{role}</p>
        <p className={`leading-snug truncate mt-0.5 ${desktop ? "text-[19px]" : "text-[11px]"}`} style={{ color: "rgba(255, 255, 255, 0.78)" }}>{stack}</p>
      </div>
    </a>
  );
}

export default function ExperienceCard({ desktop, expanded, nav }: { desktop?: boolean; expanded?: boolean; nav?: boolean }) {
  const show = desktop || expanded;
  const mask = desktop ? SCROLL_MASK_DESKTOP : SCROLL_MASK_MOBILE;
  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: show ? theme.rowBg : "transparent" }}>
      <CardFace desktop={desktop} fill={!show} nav={nav} />
      {show && (
        <div
          className={`flex-1 overflow-y-auto card-scrollbar pb-14 ${desktop ? "px-5 pt-6" : "px-4 pt-4"}`}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        >
          <p className={`${desktop ? "text-[14px]" : "text-[11px]"} font-bold tracking-[0.25em] uppercase mb-3`} style={{ color: "rgba(255,255,255)" }}>Where I've Worked</p>
          {TRANSACTIONS.map((tx) => (
            <TransactionRow key={tx.company} {...tx} desktop={desktop} />
          ))}
        </div>
      )}
    </div>
  );
}
