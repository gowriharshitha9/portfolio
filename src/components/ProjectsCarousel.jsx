import React, { useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { PixelInvader } from "./PixieIcons";

export default function ProjectsCarousel({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("All");

  // Dynamically build category tabs from whatever categories exist in PROJECTS
  const categories = [
    "All",
    ...Array.from(new Set(PROJECTS.map((p) => p.category).filter(Boolean))),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  // Duplicate items so the marquee loops seamlessly
  const trackItems = [...filteredProjects, ...filteredProjects];

  return (
    <section id="projects" className="scroll-mt-20 space-y-6">
      {/* Header & Filter Tabs */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#09090B] pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white dark:bg-[#181622] border-2 border-[#09090B] shadow-pixel-sm">
            <PixelInvader className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-pixel text-lg sm:text-xl">
              DEPLOYED_APPLICATIONS
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              Hover to pause • {PROJECTS.length} builds live on Vercel & AI Studio
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-3 py-1.5 font-pixel text-[10px] border-2 border-[#09090B] transition ${
                activeFilter === tab
                  ? "bg-[#4C3D75] text-white shadow-pixel-sm"
                  : "bg-white dark:bg-[#181622] hover:bg-[#DCD6F0] hover:text-[#09090B]"
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Balanced-Width Infinite Marquee Track */}
      <div className="relative w-[92vw] max-w-[1440px] left-1/2 -translate-x-1/2 overflow-hidden group py-3">
        <div
          key={activeFilter}
          style={{
            animationDuration: `${Math.max(filteredProjects.length * 5, 20)}s`,
          }}
          className="flex w-max gap-6 px-3 animate-infinite-scroll group-hover:[animation-play-state:paused]"
        >
          {trackItems.map((project, idx) => {
            const repoLink = project.repoUrl || project.github;
            const liveLink = project.liveUrl || project.live;
            const stackList = project.stack || project.tech || [];
            const desc = project.summary || project.description || "";
            const sub = project.subtitle || project.tagline || "";

            const hasValidRepo = repoLink && !repoLink.startsWith("[PASTE_");
            const hasValidLive = liveLink && !liveLink.startsWith("[PASTE_");

            return (
              <article
                key={`${project.id || project.title}-${idx}`}
                className="w-[340px] sm:w-[400px] shrink-0 border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div>
                  {/* Retro Window Titlebar */}
                  <div className="bg-[#D4D4DC] dark:bg-[#252236] px-3.5 py-2 border-b-2 border-[#09090B] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-1.5 py-0.5 bg-[#4C3D75] text-white font-pixel text-[10px] border border-[#09090B] shrink-0">
                        #{project.number || String((idx % filteredProjects.length) + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-pixel text-xs sm:text-sm text-[#09090B] dark:text-white truncate">
                        {project.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-300 shrink-0">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-4">
                    <div>
                      <p className="text-xs font-bold text-[#4C3D75] dark:text-[#9B8EC4] line-clamp-1">
                        {sub}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 line-clamp-3">
                        {desc}
                      </p>
                    </div>

                    {/* Stack Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {stackList.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-semibold bg-[#F4F4F6] dark:bg-[#221F30] border border-[#09090B]"
                        >
                          {tech}
                        </span>
                      ))}
                      {stackList.length > 5 && (
                        <span className="px-2 py-0.5 text-[10px] font-semibold bg-[#DCD6F0] text-[#09090B] border border-[#09090B]">
                          +{stackList.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Window Footer Actions */}
                <div className="px-5 py-3 bg-[#F4F4F6] dark:bg-[#12101C] border-t-2 border-[#09090B] flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="px-2.5 py-1 bg-white dark:bg-[#181622] hover:bg-[#DCD6F0] hover:text-[#09090B] border border-[#09090B] text-[11px] font-bold transition"
                  >
                    Inspect Specs
                  </button>

                  <div className="flex items-center gap-2">
                    {hasValidRepo && (
                      <a
                        href={repoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#D4D4DC] hover:bg-white text-[#09090B] border border-[#09090B] text-[11px] font-bold transition"
                      >
                        <GitBranch className="w-3 h-3" />
                        <span>Code</span>
                      </a>
                    )}

                    {hasValidLive && (
                      <a
                        href={liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#9B8EC4] hover:bg-[#DCD6F0] text-[#09090B] border border-[#09090B] text-[11px] font-bold transition"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}