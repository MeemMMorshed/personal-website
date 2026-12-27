"use client";

import { ArrowUpRight, BookOpen, Bot, Code2, CreditCard, Layers, Trophy } from "lucide-react";
import { ID_THEMES, SCROLL_MASK_MOBILE, SCROLL_MASK_DESKTOP } from "../idThemes";
import { publicAsset } from "../publicAsset";

const theme = ID_THEMES.projects;

interface Project {
  icon: React.ElementType;
  logo?: string;
  name: string;
  description: string;
  tech: string;
  href: string;
}

export const PROJECTS: Project[] = [
  { icon: Bot, logo: "/projects/aios.svg", name: "AIOS", description: "Go-based runtime for scheduling and managing autonomous agents", tech: "Go · Python · gRPC · React", href: "https://github.com/MeemMMorshed/AIOS" },
  { icon: Layers, logo: "/projects/trading-card-agent.svg", name: "Trading Card Agent", description: "Finds Pokémon cards on Facebook Marketplace and negotiates with sellers", tech: "Python · FastAPI · LangGraph · PostgreSQL · Redis · React", href: "https://github.com/MeemMMorshed/Trading-Card-Agent" },
  { icon: CreditCard, logo: "/projects/payflow.svg", name: "PayFlow", description: "A simulated distributed payments platform with account and ledger services", tech: "Java · Spring Boot · PostgreSQL · Maven · Docker", href: "https://github.com/MeemMMorshed/PayFlow" },
  { icon: BookOpen, logo: "/projects/openlecture.svg", name: "Open Lecture", description: "Real-time lecture hall discovery web application", tech: "Java · Spring Boot · React · PostgreSQL · Kafka", href: "https://github.com/MeemMMorshed/open-lecture" },
  { icon: Trophy, logo: "/projects/plwebsite.svg", name: "PLWebsite", description: "Full-stack Premier League site with scraped league data", tech: "React · JavaScript · Spring Boot · Java · PostgreSQL", href: "https://github.com/MeemMMorshed/PLWebsite" },
  { icon: Bot, logo: "/projects/job-finding-bot.svg", name: "Job Finding Bot", description: "Finds Ontario tech roles and emails personalized job digests", tech: "Python · SQLite · Docker · Gmail SMTP", href: "https://github.com/MeemMMorshed/Job-Finding-Bot" },
  { icon: Code2, logo: "/projects/skyfall.svg", name: "SkyFall", description: "Android game published in 2023 - repository contains recovered source", tech: "Java · Android", href: "https://github.com/MeemMMorshed/SkyFall" },
];




function SpaceLandscape() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={publicAsset("/cards/pirates.png")}
      alt=""
      aria-hidden
      className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center 70%" }}
    />
  );
}

function CardFace({ desktop, fill, nav }: { desktop?: boolean; fill?: boolean; nav?: boolean }) {
  return (
    <div
      className={`w-full relative overflow-hidden ${fill ? "flex-1" : "flex-shrink-0"}`}
      style={!fill ? { height: desktop ? "clamp(160px, 30dvh, 300px)" : "300px" } : undefined}
    >
      <SpaceLandscape />
      {desktop && <div className="absolute inset-0 bg-black/50" />}
      <div className="absolute inset-0 flex flex-col p-4">
        <div className="flex items-start justify-between">
          <p className={`${nav || desktop ? "text-[20px]" : "text-[12px]"} tracking-[0.35em] font-bold uppercase text-white/90 leading-none mb-1`}>
            {theme.category}
          </p>
          <div
            className={`px-2 rounded ${nav || desktop ? "text-[16px]" : "text-[10px]"} font-bold tracking-widest uppercase`}
            style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(4px)", color: "#d7dbf0" }}
          >
            3
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectRow({ icon: Icon, logo, name, description, tech, href, desktop, onRowClick }: Project & { desktop?: boolean; onRowClick?: (id: string) => void }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`flex items-center border-b-2 last:border-0 group active:scale-[0.98] px-3 rounded-none transition-all cursor-pointer
        ${desktop ? "py-5 gap-5" : "py-5 gap-4"}`}
      style={{ borderColor: theme.rowBorder }}
      onMouseEnter={desktop ? (e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; } : undefined}
      onMouseLeave={desktop ? (e) => { e.currentTarget.style.background = ""; } : undefined}
    >
      <div
        className={`shrink-0 overflow-hidden flex items-center justify-center ${logo ? (desktop ? "w-32 h-20" : "w-24 h-16") : (desktop ? "w-16 h-16" : "w-10 h-10")}`}
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        {logo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={publicAsset(logo)} alt={`${name} project icon`} className="w-full h-full object-contain p-1.5" />
          : <Icon size={desktop ? 26 : 17} style={{ color: theme.rowIconColor }} strokeWidth={1.8} />
        }
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className={`font-semibold leading-tight truncate ${desktop ? "text-[20px]" : "text-sm"}`} style={{ color: theme.rowText }}>{name}</p>
          <ArrowUpRight size={13} className="shrink-0 text-white/40 ml-auto" strokeWidth={2} />
        </div>
        <p className={`leading-snug truncate mt-0.5 ${desktop ? "text-[16px]" : "text-xs"}`} style={{ color: "rgba(255,255,255,0.86)" }}>{description}</p>
        <p className={`leading-snug truncate mt-0.5 ${desktop ? "text-[14px]" : "text-[11px]"}`} style={{ color: "rgba(255,255,255,0.78)" }}>{tech}</p>
      </div>
    </a>
  );
}

export default function ProjectsCard({ desktop, expanded, nav }: { desktop?: boolean; expanded?: boolean; nav?: boolean }) {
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
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase mb-3" style={{ color: "rgba(255,255,255)" }}>What I've Built</p>
          {PROJECTS.map((p) => (
            <ProjectRow key={p.name} {...p} desktop={desktop} />
          ))}
        </div>
      )}
    </div>
  );
}
