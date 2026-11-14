import { useState } from 'react';
import { STACK_GROUPS } from '../data/portfolioData';
import { PixelClipboard, PixelHeadphones, PixelMusicPlayer } from './PixieIcons';

const KEYCAP_TILTS = [
  'rotate-[-1deg]',
  'rotate-[1.2deg]',
  'rotate-[-0.6deg]',
  'rotate-[0.8deg]',
  'rotate-[-1.2deg]',
  'rotate-[0.5deg]',
];

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section
      id="stack"
      className="scroll-mt-16 min-h-[85vh] flex flex-col justify-center py-10 space-y-10"
    >
      {/* Header + Interactive Category Pill Rail */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-[#09090B] dark:border-zinc-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-white dark:bg-[#181622] border-2 border-[#09090B] shadow-pixel-sm">
            <PixelClipboard className="w-7 h-7" />
          </div>
          <div>
            <span className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4] tracking-widest">
              OPEN_ARSENAL // PIXIE_KEYS
            </span>
            <h2 className="font-pixel text-2xl sm:text-3xl mt-1">
              TECH_STACK
            </h2>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', ...STACK_GROUPS.map((g) => g.category)].map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveCategory(tab);
                  setSelectedSkill(null);
                }}
                className={`px-3 py-1.5 font-pixel text-[10px] border-2 border-[#09090B] transition ${
                  isActive
                    ? 'bg-[#9B8EC4] text-[#09090B] shadow-pixel-sm -translate-y-0.5'
                    : 'bg-white dark:bg-[#181622] text-zinc-700 dark:text-zinc-300 hover:bg-[#DCD6F0] hover:text-[#09090B]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Boxless Open-Canvas Keycap Matrix (No Rectangular Window Containers) */}
      <div className="space-y-8">
        {STACK_GROUPS.filter(
          (group) => activeCategory === 'ALL' || group.category === activeCategory
        ).map((group, groupIdx) => (
          <div key={group.category} className="space-y-3.5">
            {/* Minimal Editorial Divider Line */}
            <div className="flex items-center gap-3">
              <span className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4] tracking-wider">
                0{groupIdx + 1} // {group.category}
              </span>
              <div className="h-[2px] flex-1 bg-zinc-300 dark:bg-zinc-800" />
            </div>

            {/* Tactile Pixel Keycaps Floating Directly on Canvas */}
            <div className="flex flex-wrap gap-3.5 sm:gap-4">
              {group.items.map((skill, idx) => {
                const isSelected = selectedSkill === skill;
                const tiltClass = KEYCAP_TILTS[(groupIdx + idx) % KEYCAP_TILTS.length];

                return (
                  <button
                    key={skill}
                    onClick={() => setSelectedSkill(isSelected ? null : skill)}
                    className={`group relative px-4 py-3 border-2 border-[#09090B] font-mono text-xs sm:text-sm font-bold transition-all duration-150 ${tiltClass} hover:rotate-0 hover:-translate-y-1 active:translate-y-[2px] active:shadow-none ${
                      isSelected
                        ? 'bg-[#9B8EC4] text-[#09090B] shadow-[5px_5px_0px_#09090B] scale-105'
                        : 'bg-white dark:bg-[#181622] text-zinc-900 dark:text-zinc-100 hover:bg-[#DCD6F0] hover:text-[#09090B] shadow-[4px_4px_0px_#09090B]'
                    }`}
                  >
                    {/* Top Keycap Inner Bevel Highlight */}
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 border border-[#09090B] transition-colors ${
                          isSelected
                            ? 'bg-[#09090B]'
                            : 'bg-[#9B8EC4] group-hover:bg-[#4C3D75]'
                        }`}
                      />
                      <span>{skill}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Minimal Floating Status Strip */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <div className="flex items-center gap-2.5 font-semibold">
          <PixelHeadphones className="w-5 h-5" />
          <span>
            {selectedSkill
              ? `ACTIVE_KEY // ${selectedSkill.toUpperCase()} LOADED`
              : 'Click any pixel keycap to highlight · React + Vite + Tailwind + Git + Vercel'}
          </span>
        </div>
        <PixelMusicPlayer className="w-5 h-5" />
      </div>
    </section>
  );
}