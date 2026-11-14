import { useState, useRef } from 'react';
import { Sparkles, Terminal } from 'lucide-react';

const GIRL_IN_SPECS_ASCII = [
  '              .::/++oooo++/::.              ',
  '          .:+osyhddddddddddddhyso+:.        ',
  '        .+yhddmNNNNNNNNNNNNNNNNmddhy+.      ',
  '      .+hdmNNNNNNNNNNNNNNNNNNNNNNNNmdh+.    ',
  '     :ydmNNNNNNmhyso++++++osyhdmNNNNNNmdy:  ',
  '    :hdmNNNNmy+:.            .:+ymNNNNmdh:  ',
  '   .ydmNNNmy:.                  .:ymNNNmdy. ',
  '   +dmNNNm+.    ..          ..    .+mNNNmd+ ',
  '  .hmNNNNs.   .----.      .----.   .sNNNNmh.',
  '  :dmNNNm:  .+======+.  .+======+.  :mNNNmd:',
  '  +dmNNNm-  |  (@@)  |==|  (@@)  |  -mNNNmd+',
  '  +dmNNNm-  |        |  |        |  -mNNNmd+',
  '  :dmNNNm:  .+======+.  .+======+.  :mNNNmd:',
  '  .hmNNNNs.            ..          .sNNNNmh.',
  '   +dmNNNm+.         .::::.       .+mNNNmd+ ',
  '   .ydmNNNmy:.      `------`    .:ymNNNmdy. ',
  '    :hdmNNNNmy+:.    .::::.   .:+ymNNNNmdh: ',
  '     :ydmNNNNNNmhyo+::----::+oyhmNNNNNNmdy: ',
  '      .+hdmNNNNNNNNmdhyyyyhdmNNNNNNNNmdh+.  ',
  '      ./oyhdmNNNNNNNNNNNNNNNNNNNNNNmdhyo/.  ',
  '    .:+osyhddmNNNNNNNNNNNNNNNNNNNNmddhyso+: ',
  '  .:+ossyhhddmNNNNNNNNNNNNNNNNNNNNmddhhyyso+',
  ' .+oossyyhhddmNNNNNNNNNNNNNNNNNNNNmddhhyysso',
];

const TINT_MODES = {
  lavender: {
    label: 'LAVENDER',
    text: 'text-[#4C3D75] dark:text-[#DCD6F0]',
    accent: 'text-[#9B8EC4]',
    bg: 'bg-[#F8F7FC] dark:bg-[#161421]',
  },
  violet: {
    label: 'VIOLET',
    text: 'text-[#6D28D9] dark:text-[#C4B5FD]',
    accent: 'text-[#7C3AED]',
    bg: 'bg-white dark:bg-[#12101C]',
  },
  mono: {
    label: 'MONO',
    text: 'text-zinc-900 dark:text-zinc-100',
    accent: 'text-zinc-500',
    bg: 'bg-[#F4F4F6] dark:bg-[#0E0E12]',
  },
};

export default function AsciiPortrait() {
  const [tint, setTint] = useState('lavender');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -8, y: relX * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const activeStyle = TINT_MODES[tint];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 160ms ease-out',
      }}
      className="animate-float-hero w-full max-w-md mx-auto border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel select-none"
    >
      {/* Retro Pixie OS Titlebar */}
      <div className="bg-[#4C3D75] text-white px-3 py-1.5 border-b-2 border-[#09090B] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#DCD6F0]" />
          <span className="font-pixel text-[11px] tracking-wide">harshitha_specs.ascii</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-4 h-4 bg-[#D4D4DC] text-[#09090B] border border-[#09090B] flex items-center justify-center font-pixel text-[9px] leading-none">
            _
          </span>
          <span className="w-4 h-4 bg-[#D4D4DC] text-[#09090B] border border-[#09090B] flex items-center justify-center font-pixel text-[9px] leading-none">
            □
          </span>
          <span className="w-4 h-4 bg-[#9B8EC4] text-[#09090B] border border-[#09090B] flex items-center justify-center font-pixel text-[9px] leading-none">
            ×
          </span>
        </div>
      </div>

      {/* Sub-toolbar with ASCII Tint Selector */}
      <div className="px-3 py-1.5 bg-[#E6E6EE] dark:bg-[#221F30] border-b-2 border-[#09090B] flex items-center justify-between text-[10px] font-mono">
        <span className="text-zinc-600 dark:text-zinc-300 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#4C3D75] dark:text-[#9B8EC4]" />
          44×23 CHAR MATRIX
        </span>
        <div className="flex items-center gap-1">
          {Object.keys(TINT_MODES).map((key) => (
            <button
              key={key}
              onClick={() => setTint(key)}
              className={`px-1.5 py-0.5 font-pixel text-[9px] border border-[#09090B] transition ${
                tint === key
                  ? 'bg-[#9B8EC4] text-[#09090B]'
                  : 'bg-white dark:bg-[#181622] text-zinc-600 dark:text-zinc-300 hover:bg-[#DCD6F0]'
              }`}
            >
              {TINT_MODES[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Floating ASCII Art Canvas */}
      <div className={`p-4 sm:p-5 overflow-x-auto flex justify-center ${activeStyle.bg}`}>
        <pre
          aria-label="ASCII portrait of a girl wearing glasses"
          className={`font-mono text-[8.5px] sm:text-[10px] leading-[1.15] tracking-tight font-bold ${activeStyle.text}`}
        >
          {GIRL_IN_SPECS_ASCII.join('\n')}
        </pre>
      </div>

      {/* Bottom Status Bar */}
      <div className="px-3 py-1 bg-white dark:bg-[#181622] border-t-2 border-[#09090B] flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
        <span>STATUS: READY // UTF-8</span>
        <span className="text-[#4C3D75] dark:text-[#9B8EC4] font-semibold">SPECS.EXE</span>
      </div>
    </div>
  );
}