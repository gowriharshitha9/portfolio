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
  ArrowUpRight,
  Mail,
  Download,
  Monitor,
  FileCode2,
  GraduationCap,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  RESEARCH_HIGHLIGHTS,
  EDUCATION,
} from './data/portfolioData';
import PixieGirl from './components/PixieGirl';
import CodePet from './components/CodePet';
import {
  PixelHeadphones,
  PixelInvader,
  PixelClipboard,
  PixelSearchDoc,
  PixelMusicPlayer,
  PixelStar,
  PixelDisc,
} from './components/PixieIcons';

export default function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('pixie-portfolio-theme') === 'dark'
  );
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [stackFilter, setStackFilter] = useState('ALL');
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

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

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

            <a
              href="#"
              className="font-pixel text-xs sm:text-sm tracking-tight text-[#09090B] dark:text-white"
            >
              
            </a>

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
              <a href="#education" className="hover:text-[#4C3D75] dark:hover:text-[#9B8EC4] transition">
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
          {/* HERO SECTION: Staggered Editorial Reveal (Name + Web Developer + Quote) + Floating Pixie Girl */}
        <section className="min-h-[82vh] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Clean Staggered Typography */}
          <div className="lg:col-span-6 space-y-6">
            {/* Role Tag */}
            <div
              style={{ animationDelay: '100ms' }}
              className="animate-cafe-reveal inline-flex items-center gap-2.5 px-3 py-1 bg-[#DCD6F0] text-[#09090B] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-[10px] tracking-wider"
            >
              <span className="w-2 h-2 bg-[#4C3D75] animate-ping" />
              <span>WEB DEVELOPER</span>
            </div>

            {/* Staggered Name Reveal */}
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

            {/* Minimal Editorial Quote */}
            <blockquote
              style={{ animationDelay: '560ms' }}
              className="animate-cafe-reveal max-w-md border-l-4 border-[#9B8EC4] pl-4 py-1 text-xs sm:text-sm italic leading-relaxed text-zinc-700 dark:text-zinc-300"
            >
              “Crafting interfaces where crisp code meets expressive pixel soul.”
            </blockquote>
          </div>

          {/* Right Side: Boxless Floating Blinking Pixie Girl */}
          <div className="lg:col-span-6 flex justify-center">
            <PixieGirl />
          </div>
          <HeroSky/>
        </section>  

        {/* SELECTED WORK SECTION */}
        <section id="projects" className="scroll-mt-20 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#09090B] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white dark:bg-[#181622] border-2 border-[#09090B] shadow-pixel-sm">
                <PixelInvader className="w-7 h-7" />
              </div>
              <div>
                <h2 className="font-pixel text-lg sm:text-xl">DEPLOYED_APPLICATIONS</h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  5 production React + Tailwind builds live on Vercel
                </p>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5">
              {['All', 'Frontend Systems', 'Live APIs'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3 py-1.5 font-pixel text-[10px] border-2 border-[#09090B] transition ${
                    activeFilter === tab
                      ? 'bg-[#4C3D75] text-white shadow-pixel-sm'
                      : 'bg-white dark:bg-[#181622] hover:bg-[#DCD6F0] hover:text-[#09090B]'
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Project Windows Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div>
                  {/* Retro Window Titlebar */}
                  <div className="bg-[#D4D4DC] dark:bg-[#252236] px-3.5 py-2 border-b-2 border-[#09090B] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 bg-[#4C3D75] text-white font-pixel text-[10px] border border-[#09090B]">
                        #{project.number}
                      </span>
                      <h3 className="font-pixel text-sm text-[#09090B] dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-4">
                    <div>
                      <p className="text-xs font-bold text-[#4C3D75] dark:text-[#9B8EC4]">
                        {project.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {project.summary}
                      </p>
                    </div>

                    {/* Stack Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-semibold bg-[#F4F4F6] dark:bg-[#221F30] border border-[#09090B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Window Footer Actions */}
                <div className="px-5 py-3 bg-[#F4F4F6] dark:bg-[#12101C] border-t-2 border-[#09090B] flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-2.5 py-1 bg-white dark:bg-[#181622] hover:bg-[#DCD6F0] hover:text-[#09090B] border border-[#09090B] text-[11px] font-bold transition"
                  >
                    Inspect Specs
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#D4D4DC] hover:bg-white text-[#09090B] border border-[#09090B] text-[11px] font-bold transition"
                    >
                      <GitBranch className="w-3 h-3" />
                      <span>Code</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 bg-[#9B8EC4] hover:bg-[#DCD6F0] text-[#09090B] border border-[#09090B] text-[11px] font-bold transition"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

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
            className="w-full max-w-lg border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel"
          >
            <div className="bg-[#4C3D75] text-white px-4 py-2 border-b-2 border-[#09090B] flex items-center justify-between">
              <span className="font-pixel text-xs">
                SPEC_INSPECTOR // {selectedProject.title.toUpperCase()}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-5 h-5 bg-[#D4D4DC] text-[#09090B] border border-[#09090B] flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-pixel text-base">{selectedProject.title}</h3>
                <p className="text-xs font-bold text-[#4C3D75] dark:text-[#9B8EC4] mt-0.5">
                  {selectedProject.subtitle}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {selectedProject.summary}
              </p>

              <div className="p-3.5 bg-[#F4F4F6] dark:bg-[#221F30] border border-[#09090B] space-y-2">
                <h4 className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4]">
                  ENGINEERING HIGHLIGHTS
                </h4>
                <ul className="space-y-1.5 text-xs">
                  {selectedProject.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#4C3D75] dark:text-[#9B8EC4] font-bold">▪</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D4D4DC] text-[#09090B] font-pixel text-[11px] border-2 border-[#09090B] shadow-pixel-sm"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#9B8EC4] text-[#09090B] font-pixel text-[11px] border-2 border-[#09090B] shadow-pixel-sm"
                >
                  <span>Open Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
