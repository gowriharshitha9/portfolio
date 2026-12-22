import ProjectsCarousel from "./components/ProjectsCarousel";
import TechStackSection from './components/TechStackSection';
import ResearchSection from './components/ResearchSection';
import EducationSection from './components/EducationSection';
import HeroSky from './components/HeroSky';
import { useState, useEffect } from 'react';

import {
  ExternalLink,
  GitBranch,
  Copy,
  Check,
  Sun,
  Moon,
  Mail,
  Download,
  X,
} from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import PixieGirl from './components/PixieGirl';
import CodePet from './components/CodePet';

export default function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('pixie-portfolio-theme') === 'dark'
  );
  const [selectedProject, setSelectedProject] = useState(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('pixie-portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pixie-portfolio-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setStartMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="min-h-screen pixel-grid-bg text-zinc-900 dark:text-zinc-100 font-mono selection:bg-[#9B8EC4] selection:text-[#09090B]">
      {/* Scroll-Reactive Purple Code Pet */}
      <CodePet />

      {/* TOP PIXIE OS TASKBAR */}
      <header className="sticky top-0 z-40 border-b-2 border-[#09090B] bg-white/95 dark:bg-[#181622]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Left: Start Button + System Brand */}
          <div className="relative flex items-center gap-3">
            <button
              onClick={() => setStartMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#9B8EC4] hover:bg-[#DCD6F0] text-[#09090B] font-pixel text-[10px] border-2 border-[#09090B] shadow-pixel-sm transition"
            >
              <span className="w-2 h-2 bg-[#09090B] inline-block" />
              <span>START</span>
            </button>

            {/* Start Menu Dropdown */}
            {startMenuOpen && (
              <>
                <div
                  onClick={() => setStartMenuOpen(false)}
                  className="fixed inset-0 z-40"
                />
                <div className="absolute left-0 top-11 w-60 bg-white dark:bg-[#181622] border-2 border-[#09090B] shadow-pixel z-50">
                  <div className="bg-[#4C3D75] text-white px-3 py-1.5 font-pixel text-[10px] border-b-2 border-[#09090B]">
                    PIXIE_OS // DIRECTORY
                  </div>
                  <nav className="p-1.5 flex flex-col gap-1 text-xs">
                    <a
                      href="#projects"
                      onClick={() => setStartMenuOpen(false)}
                      className="px-2.5 py-1.5 hover:bg-[#DCD6F0] hover:text-[#09090B] flex justify-between"
                    >
                      <span>01. Projects</span>
                      <span>→</span>
                    </a>
                    <a
                      href="#stack"
                      onClick={() => setStartMenuOpen(false)}
                      className="px-2.5 py-1.5 hover:bg-[#DCD6F0] hover:text-[#09090B] flex justify-between"
                    >
                      <span>02. Tech Stack</span>
                      <span>→</span>
                    </a>
                    <a
                      href="#education"
                      onClick={() => setStartMenuOpen(false)}
                      className="px-2.5 py-1.5 hover:bg-[#DCD6F0] hover:text-[#09090B] flex justify-between"
                    >
                      <span>03. Education</span>
                      <span>→</span>
                    </a>
                    <a
                      href="#labs"
                      onClick={() => setStartMenuOpen(false)}
                      className="px-2.5 py-1.5 hover:bg-[#DCD6F0] hover:text-[#09090B] flex justify-between"
                    >
                      <span>04. Research & AI Labs</span>
                      <span>→</span>
                    </a>
                    <a
                      href="#contact"
                      onClick={() => setStartMenuOpen(false)}
                      className="px-2.5 py-1.5 hover:bg-[#DCD6F0] hover:text-[#09090B] flex justify-between"
                    >
                      <span>05. Contact</span>
                      <span>→</span>
                    </a>
                  </nav>
                </div>
              </>
            )}
          </div>

          {/* Center/Right: Separate Section Links + Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-5">
            <nav className="hidden md:flex items-center gap-5 font-pixel text-[10px]">
              <a
                href="#projects"
                className="hover:text-[#4C3D75] dark:hover:text-[#9B8EC4] transition"
              >
                PROJECTS
              </a>
              <a
                href="#stack"
                className="hover:text-[#4C3D75] dark:hover:text-[#9B8EC4] transition"
              >
                STACK
              </a>
              <a
                href="#education"
                className="hover:text-[#4C3D75] dark:hover:text-[#9B8EC4] transition"
              >
                EDUCATION
              </a>
              <a
                href="#labs"
                className="hover:text-[#4C3D75] dark:hover:text-[#9B8EC4] transition"
              >
                RESEARCH
              </a>
              <a
                href="#contact"
                className="hover:text-[#4C3D75] dark:hover:text-[#9B8EC4] transition"
              >
                CONTACT
              </a>
            </nav>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
              className="p-2 bg-white dark:bg-[#221F30] border-2 border-[#09090B] shadow-pixel-sm hover:bg-[#DCD6F0] hover:text-[#09090B] transition"
            >
              {darkMode ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* HERO SECTION */}
        <section className="min-h-[82vh] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div
              style={{ animationDelay: '100ms' }}
              className="animate-cafe-reveal inline-flex items-center gap-2.5 px-3 py-1 bg-[#DCD6F0] text-[#09090B] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-[10px] tracking-wider"
            >
              <span className="w-2 h-2 bg-[#4C3D75] animate-ping" />
              <span>WEB DEVELOPER</span>
            </div>

            <div className="space-y-3">
              <h1
                aria-label={PROFILE.name}
                style={{ animationDelay: '240ms' }}
                className="animate-cafe-reveal font-pixel text-3xl sm:text-5xl lg:text-[54px] leading-[1.15] tracking-tight text-[#09090B] dark:text-white"
              >
                {PROFILE.name}
                <span className="inline-block w-3 h-7 sm:h-10 ml-2 bg-[#9B8EC4] border-2 border-[#09090B] animate-pulse align-middle" />
              </h1>

              <p
                style={{ animationDelay: '400ms' }}
                className="animate-cafe-reveal font-pixel text-xs sm:text-sm text-[#4C3D75] dark:text-[#9B8EC4] tracking-widest uppercase"
              >
                // Web Developer
              </p>
            </div>

            <blockquote
              style={{ animationDelay: '560ms' }}
              className="animate-cafe-reveal max-w-md border-l-4 border-[#9B8EC4] pl-4 py-1 text-xs sm:text-sm italic leading-relaxed text-zinc-700 dark:text-zinc-300"
            >
              “Crafting interfaces where crisp code meets expressive pixel soul.”
            </blockquote>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <PixieGirl />
          </div>
          <HeroSky />
        </section>

        {/* INFINITE CAROUSEL PROJECTS SECTION */}
        <ProjectsCarousel onSelectProject={setSelectedProject} />

        {/* DEDICATED FULL-SCREEN TECH STACK SECTION */}
        <TechStackSection />
        <EducationSection />

        {/* INTERACTIVE RESEARCH & AI LABS SECTION */}
        <ResearchSection />

        {/* CONTACT TERMINAL FOOTER */}
        <footer
          id="contact"
          className="scroll-mt-20 border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel"
        >
          <div className="bg-[#D4D4DC] dark:bg-[#252236] px-4 py-2 border-b-2 border-[#09090B] flex items-center justify-between">
            <span className="font-pixel text-xs text-[#09090B] dark:text-white">
              CONNECT.BAT
            </span>
            <span className="text-[10px]">READY FOR INTERNSHIP ROLES</span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-lg">
              <h2 className="font-pixel text-base sm:text-lg">
                Let’s build crisp frontend interfaces.
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Available for Frontend Engineering and Software Development internships. Reach out via email, connect on LinkedIn, or inspect my repositories on GitHub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/resume.pdf"
                download="Gowri_Harshitha_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#9B8EC4] hover:bg-[#DCD6F0] text-[#09090B] font-pixel text-xs border-2 border-[#09090B] shadow-pixel-sm transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#221F30] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-xs hover:bg-[#DCD6F0] hover:text-[#09090B] transition"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4C3D75]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#221F30] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-xs hover:bg-[#DCD6F0] hover:text-[#09090B] transition"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#DCD6F0] hover:bg-white text-[#09090B] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-xs transition"
              >
                <svg
                  viewBox="0 0 16 16"
                  shapeRendering="crispEdges"
                  className="w-3.5 h-3.5"
                >
                  <path
                    fill="#09090B"
                    d="M2 1h12v1h1v12h-1v1H2v-1H1V2h1V1zm2 3v2h2V4H4zm0 3v5h2V7H4zm3 0v5h2V9h1v3h2V8h-1V7h-2v1H9V7H7z"
                  />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#221F30] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-xs hover:bg-[#DCD6F0] hover:text-[#09090B] transition"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Case Study Inspector Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel"
          >
            <div className="bg-[#4C3D75] text-white px-4 py-2 border-b-2 border-[#09090B] flex items-center justify-between">
              <span className="font-pixel text-xs truncate">
                SPEC_INSPECTOR // {selectedProject.title.toUpperCase()}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-5 h-5 bg-[#D4D4DC] text-[#09090B] border border-[#09090B] flex items-center justify-center shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                {selectedProject.badge && (
                  <p className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4] mb-1">
                    {selectedProject.badge}
                  </p>
                )}
                <h3 className="font-pixel text-base">{selectedProject.title}</h3>
                <p className="text-xs font-bold text-[#4C3D75] dark:text-[#9B8EC4] mt-0.5">
                  {selectedProject.subtitle || selectedProject.tagline}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {selectedProject.summary || selectedProject.description}
              </p>

              <div className="p-3.5 bg-[#F4F4F6] dark:bg-[#221F30] border border-[#09090B] space-y-2">
                <h4 className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4]">
                  ENGINEERING HIGHLIGHTS
                </h4>
                <ul className="space-y-1.5 text-xs">
                  {selectedProject.highlights?.map((pt) => {
                    const [lead, ...rest] = pt.split(': ');
                    return (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#4C3D75] dark:text-[#9B8EC4] font-bold">▪</span>
                        <span>
                          {rest.length > 0 ? (
                            <>
                              <strong className="text-[#4C3D75] dark:text-[#DCD6F0]">{lead}:</strong>{' '}
                              {rest.join(': ')}
                            </>
                          ) : (
                            pt
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                {(selectedProject.repoUrl || selectedProject.github) &&
                  !(selectedProject.repoUrl || selectedProject.github).startsWith('[PASTE_') && (
                    <a
                      href={selectedProject.repoUrl || selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D4D4DC] text-[#09090B] font-pixel text-[11px] border-2 border-[#09090B] shadow-pixel-sm"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                {(selectedProject.liveUrl || selectedProject.live) &&
                  !(selectedProject.liveUrl || selectedProject.live).startsWith('[PASTE_') && (
                    <a
                      href={selectedProject.liveUrl || selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#9B8EC4] text-[#09090B] font-pixel text-[11px] border-2 border-[#09090B] shadow-pixel-sm"
                    >
                      <span>Open Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}