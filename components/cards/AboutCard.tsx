"use client";

import { ID_THEMES, SCROLL_MASK_MOBILE, SCROLL_MASK_DESKTOP } from "../idThemes";
import { publicAsset } from "../publicAsset";

const theme = ID_THEMES.about;

function TorontoLandscape() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={publicAsset("/cards/toronto.png")}
      alt=""
      aria-hidden
      className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center 25%" }}
    />
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function AboutCard({ desktop, expanded, nav }: { desktop?: boolean; expanded?: boolean; nav?: boolean }) {
  const show = desktop || expanded;
  const mask = desktop ? SCROLL_MASK_DESKTOP : SCROLL_MASK_MOBILE;
  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: show ? theme.rowBg : "transparent" }}>
      <div
        className={`w-full relative overflow-hidden ${show ? "flex-shrink-0" : "flex-1"}`}
        style={show ? { height: desktop ? "30dvh" : "300px" } : undefined}
      >
        <TorontoLandscape />
        {desktop && <div className="absolute inset-0 bg-black/50" />}
        <div className="absolute inset-0 flex flex-col p-[clamp(16px,1.4vw,40px)]">
          <div className="flex items-start justify-between">
            <p className={`${nav || desktop ? "text-[clamp(16px,0.85vw,24px)]" : "text-[12px]"} tracking-[0.35em] font-bold uppercase text-white/90 leading-none mb-1`}>
              {theme.category}
            </p>
            <div
              className={`px-2 rounded ${nav || desktop ? "text-[clamp(14px,0.7vw,20px)]" : "text-[10px]"} font-bold tracking-widest uppercase`}
              style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(4px)", color: "#7dd3fc" }}
            >
              1
            </div>
          </div>
        </div>
      </div>

      {show && (
        <div className="flex flex-col flex-1 overflow-hidden">
          <div
            className={`flex-1 overflow-y-auto card-scrollbar px-[clamp(24px,1.4vw,40px)] ${desktop ? "pt-[clamp(24px,1.3vw,38px)]" : "pt-4"} pb-2`}
            style={{ maskImage: mask, WebkitMaskImage: mask }}
          >
            <p className="text-[clamp(14px,0.7vw,20px)] font-bold tracking-[0.25em] uppercase mb-[clamp(20px,1.1vw,32px)]" style={{ color: "rgb(255, 255, 255)" }}>Who I Am</p>
            <div
              className={`space-y-[clamp(20px,1.1vw,32px)] leading-[1.35] font-serif mb-8 ${desktop ? "text-[clamp(24px,1.25vw,36px)]" : "text-base"}`}
              style={{ color: "rgba(255,255,255,0.88)" }}
            >
              <p>Hey, I'm Meem. I'm a software engineer focused on <em>AI, cloud technologies, and backend engineering</em>.</p>
              <p>I recently completed a co-op at Kinaxis, where I built agentic systems, developed internal tools, and contributed to cloud deployments.</p>
              <p>Before that, I was building an automated testing framework and automating manual workflows at Environment and Climate Change Canada.</p>
              <p>Outside of work, I spend most of my time playing and watching soccer, mixed martial arts, and building new projects.

</p>
              <p>Glad you stopped by. Feel free to look around and reach out!</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
