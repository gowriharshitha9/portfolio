import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Sparkles, MapPin, Award, BookOpen } from 'lucide-react';

const COURSEWORK = [
  { name: 'Data Structures & Algorithms', code: 'CS-201', level: 'CORE' },
  { name: 'Web Technologies', code: 'CS-204', level: 'FRONTEND' },
  { name: 'Operating Systems', code: 'CS-301', level: 'SYSTEMS' },
  { name: 'Database Management Systems', code: 'CS-302', level: 'DATA' },
  { name: 'Machine Learning', code: 'AI-401', level: 'AI / ML' },
];

export default function EducationSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeCourse, setActiveCourse] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="scroll-mt-24 py-6 relative"
    >
      {/* Floating Section Header (No Window Box) */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 mb-10 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#9B8EC4] border-2 border-[#09090B] shadow-pixel-sm flex items-center justify-center animate-bounce">
            <GraduationCap className="w-4 h-4 text-[#09090B]" />
          </div>
          <div>
            <span className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4] tracking-wider block">
              03 // ACADEMIC_TIMELINE
            </span>
            <h2 className="font-pixel text-lg sm:text-xl text-[#09090B] dark:text-white">
              Education
            </h2>
          </div>
        </div>

        {/* Animated Passing Year Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#DCD6F0] text-[#09090B] border-2 border-[#09090B] shadow-pixel-sm font-pixel text-[10px]">
          <span className="w-2 h-2 bg-[#4C3D75] animate-ping" />
          <span>BATCH 2024 — 2028</span>
        </div>
      </div>

      {/* Open Animated Timeline Layout */}
      <div className="relative pl-8 sm:pl-12">
        {/* Animated Vertical Pixel Spine */}
        <div
          className={`absolute left-3 sm:left-4 top-2 w-1 bg-gradient-to-b from-[#9B8EC4] via-[#4C3D75] to-transparent transition-all duration-1000 ease-out ${
            visible ? 'h-[92%]' : 'h-0'
          }`}
        />

        {/* Pulsing Timeline Node */}
        <div
          className={`absolute left-[5px] sm:left-[9px] top-1.5 w-4 h-4 bg-[#9B8EC4] border-2 border-[#09090B] transition-transform duration-500 ${
            visible ? 'scale-100 rotate-45' : 'scale-0 rotate-0'
          }`}
        />

        {/* Main Identity & Degree Info (Floating Editorial Layout) */}
        <div
          className={`space-y-6 transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
          }`}
        >
          {/* Student Name & CGPA Floating Row */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#09090B] text-white dark:bg-[#9B8EC4] dark:text-[#09090B] font-pixel text-[10px]">
              <Sparkles className="w-3 h-3" />
              GOWRI HARSHITHA MUKKOLLU
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-[#221F30] border-2 border-[#09090B] font-pixel text-[10px] text-[#09090B] dark:text-white hover:-translate-y-0.5 transition-transform">
              <Award className="w-3.5 h-3.5 text-[#4C3D75] dark:text-[#9B8EC4]" />
              CGPA: 9.48 / 10
            </span>
          </div>

          {/* Degree & College Typography */}
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-pixel text-base sm:text-lg leading-snug text-[#09090B] dark:text-white">
              B.Tech in Computer Science & Engineering
            </h3>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <span className="font-semibold">
                Dr RVR NRI Deemed to be University
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-[#9B8EC4]" />
                Andhra Pradesh, India
              </span>
            </div>
          </div>

          {/* Animated Degree Progress Bar (2024 -> 2028) */}
          <div className="max-w-md space-y-1.5 pt-1">
            <div className="flex justify-between font-pixel text-[9px] text-zinc-500 dark:text-zinc-400">
              <span>2024 (START)</span>
              <span className="text-[#4C3D75] dark:text-[#9B8EC4]">
                3RD YEAR // IN PROGRESS
              </span>
              <span>2028 (GRAD)</span>
            </div>
            <div className="h-3 w-full bg-zinc-200 dark:bg-[#221F30] border-2 border-[#09090B] p-0.5 overflow-hidden">
              <div
                className={`h-full bg-[#9B8EC4] transition-all duration-1000 delay-300 ease-out ${
                  visible ? 'w-[62%]' : 'w-0'
                }`}
              />
            </div>
          </div>

          {/* Interactive Staggered Coursework Pills */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center gap-2 font-pixel text-[10px] text-zinc-500 dark:text-zinc-400">
              <BookOpen className="w-3.5 h-3.5" />
              <span>RELEVANT COURSEWORK (HOVER / CLICK TO INSPECT)</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {COURSEWORK.map((course, idx) => {
                const isActive = activeCourse === idx;
                return (
                  <button
                    key={course.code}
                    type="button"
                    onMouseEnter={() => setActiveCourse(idx)}
                    onClick={() => setActiveCourse(idx)}
                    style={{ transitionDelay: `${200 + idx * 90}ms` }}
                    className={`group px-3.5 py-2 border-2 border-[#09090B] text-left transition-all duration-300 cursor-pointer ${
                      visible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    } ${
                      isActive
                        ? 'bg-[#9B8EC4] text-[#09090B] -translate-y-1 shadow-pixel-sm'
                        : 'bg-white dark:bg-[#181622] text-[#09090B] dark:text-zinc-200 hover:-translate-y-1 hover:bg-[#DCD6F0] hover:text-[#09090B]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-pixel text-[9px] opacity-75 mb-0.5">
                      <span>{course.code}</span>
                      <span>•</span>
                      <span>{course.level}</span>
                    </div>
                    <div className="text-xs font-medium">{course.name}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}