import { useState } from 'react';
import { Cpu, Layers, Sparkles, Terminal } from 'lucide-react';
import { PixelSearchDoc } from './PixieIcons';

const LAB_EXPERIMENTS = [
  {
    id: 'multimodal-emotion',
    code: 'EXP_01 // IEEE_PAPER',
    title: 'Multimodal Emotion Recognition System',
    subtitle: 'Cross-Modal Fusion Across Text, Facial Expressions & Speech',
    badge: 'RESEARCH PUBLICATION',
    summary:
      'Engineered an end-to-end affective computing pipeline benchmarking unimodal vs. multimodal fusion across three benchmark datasets, complete with IEEE-grade confusion matrices and comparative accuracy evaluations.',
    stages: [
      {
        step: '01. TEXT STREAM',
        tech: 'GoEmotions Dataset',
        metric: '27 Fine-Grained Labels',
        detail: 'Tokenized conversational text embeddings capturing subtle semantic sentiment shifts.',
      },
      {
        step: '02. VISION STREAM',
        tech: 'FER2013 Facial Expressions',
        metric: '48×48 Grayscale CNN',
        detail: 'Spatial facial landmark feature extraction isolating micro-expressions under varied lighting.',
      },
      {
        step: '03. SPEECH STREAM',
        tech: 'RAVDESS Audio Prosody',
        metric: 'MFCC + Pitch Contours',
        detail: 'Acoustic spectral features modeling vocal tone, cadence, and emotional intensity.',
      },
      {
        step: '04. FUSION OUTPUT',
        tech: 'Late-Fusion Classifier',
        metric: 'Outperforms Unimodal Baselines',
        detail: 'Combined modality confidence vectors evaluated via normalized confusion matrices.',
      },
    ],
  },
  {
    id: 'multilingual-rag',
    code: 'EXP_02 // AI_SYSTEMS',
    title: 'Multilingual Voice & Text Service Assistant',
    subtitle: 'Retrieval-Augmented Generation (RAG) + FastAPI + React/Vite',
    badge: 'FULL-STACK AI',
    summary:
      'Architected a bilingual public-service assistant enabling citizens to query complex civic workflows via voice or text with grounded, hallucination-resistant citations.',
    stages: [
      {
        step: '01. VOICE & TEXT IN',
        tech: 'React + Vite Client',
        metric: 'Sub-second UI Stream',
        detail: 'Accessible frontend interface supporting natural language text and speech-to-text queries.',
      },
      {
        step: '02. VECTOR RETRIEVAL',
        tech: 'Semantic Chunk Index',
        metric: 'Top-K Grounded Context',
        detail: 'Retrieves verified policy clauses before generation to eliminate unsupported answers.',
      },
      {
        step: '03. INFERENCE API',
        tech: 'FastAPI Async Backend',
        metric: 'REST + Streaming JSON',
        detail: 'Low-latency Python orchestration layer handling multilingual prompt routing and guardrails.',
      },
      {
        step: '04. CITATION OUTPUT',
        tech: 'Grounded Response UI',
        metric: 'Source-Verified Replies',
        detail: 'Delivers clear step-by-step guidance in the user’s preferred language.',
      },
    ],
  },
];

export default function ResearchSection() {
  const [activeExp, setActiveExp] = useState(LAB_EXPERIMENTS[0]);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const currentStage = activeExp.stages[activeStageIdx] || activeExp.stages[0];

  return (
    <section
      id="labs"
      className="scroll-mt-16 min-h-[80vh] flex flex-col justify-center py-10 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#09090B] dark:border-zinc-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-white dark:bg-[#181622] border-2 border-[#09090B] shadow-pixel-sm">
            <PixelSearchDoc className="w-7 h-7" />
          </div>
          <div>
            <span className="font-pixel text-[10px] text-[#4C3D75] dark:text-[#9B8EC4] tracking-widest">
              NEURAL_ARCHIVE // EXPERIMENTS
            </span>
            <h2 className="font-pixel text-xl sm:text-3xl mt-1">
              RESEARCH_&_AI_LABS
            </h2>
          </div>
        </div>

        {/* Experiment Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {LAB_EXPERIMENTS.map((exp) => {
            const isSelected = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                onClick={() => {
                  setActiveExp(exp);
                  setActiveStageIdx(0);
                }}
                className={`px-3.5 py-2 font-pixel text-[10px] border-2 border-[#09090B] transition ${
                  isSelected
                    ? 'bg-[#9B8EC4] text-[#09090B] shadow-pixel-sm -translate-y-0.5'
                    : 'bg-white dark:bg-[#181622] hover:bg-[#DCD6F0] hover:text-[#09090B]'
                }`}
              >
                {exp.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Architecture Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Experiment Brief + Interactive Pipeline Nodes */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#DCD6F0] text-[#09090B] border-2 border-[#09090B] font-pixel text-[9px]">
              <Sparkles className="w-3 h-3" />
              <span>{activeExp.badge}</span>
            </div>

            <h3 className="font-pixel text-lg sm:text-2xl leading-snug text-zinc-900 dark:text-white">
              {activeExp.title}
            </h3>

            <p className="text-xs sm:text-sm font-bold text-[#4C3D75] dark:text-[#9B8EC4]">
              {activeExp.subtitle}
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {activeExp.summary}
            </p>
          </div>

          {/* Interactive 4-Node Pipeline Stepper */}
          <div className="space-y-2.5">
            <p className="font-pixel text-[10px] text-zinc-500 dark:text-zinc-400">
              CLICK A PIPELINE NODE TO INSPECT TELEMETRY:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeExp.stages.map((st, idx) => {
                const isNodeActive = idx === activeStageIdx;
                return (
                  <button
                    key={st.step}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`text-left p-3.5 border-2 border-[#09090B] transition-all ${
                      isNodeActive
                        ? 'bg-[#9B8EC4] text-[#09090B] shadow-[4px_4px_0px_#09090B] -translate-y-0.5'
                        : 'bg-white dark:bg-[#181622] hover:bg-[#DCD6F0] hover:text-[#09090B] shadow-pixel-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between font-pixel text-[9px]">
                      <span>{st.step}</span>
                      <span>{isNodeActive ? '●' : '○'}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-bold">{st.tech}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Node Telemetry Readout */}
        <div className="lg:col-span-5 border-2 border-[#09090B] bg-white dark:bg-[#181622] shadow-pixel">
          <div className="bg-[#4C3D75] text-white px-4 py-2 border-b-2 border-[#09090B] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span className="font-pixel text-[10px]">NODE_INSPECTOR</span>
            </div>
            <span className="font-mono text-[10px] text-[#DCD6F0]">
              STAGE 0{activeStageIdx + 1}/0{activeExp.stages.length}
            </span>
          </div>

          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="font-pixel text-xs text-[#4C3D75] dark:text-[#9B8EC4]">
                {currentStage.step}
              </span>
              <span className="px-2.5 py-1 bg-[#DCD6F0] text-[#09090B] border border-[#09090B] font-pixel text-[9px]">
                {currentStage.metric}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Cpu className="w-4 h-4 text-[#4C3D75] dark:text-[#9B8EC4]" />
                <span>{currentStage.tech}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {currentStage.detail}
              </p>
            </div>

            {/* Visual Progress Bar Across Stages */}
            <div className="pt-2 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-pixel text-zinc-500">
                <span className="flex items-center gap-1">
                  <Layers className="w-3 h-3" /> PIPELINE FLOW
                </span>
                <span>{Math.round(((activeStageIdx + 1) / activeExp.stages.length) * 100)}%</span>
              </div>
              <div className="w-full h-3 bg-[#F4F4F6] dark:bg-[#221F30] border-2 border-[#09090B] p-0.5">
                <div
                  style={{
                    width: `${((activeStageIdx + 1) / activeExp.stages.length) * 100}%`,
                  }}
                  className="h-full bg-[#9B8EC4] transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}