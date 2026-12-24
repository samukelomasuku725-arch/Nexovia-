import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Gauge,
  Hammer,
  Play,
  Printer,
  ShieldCheck,
  Sparkles,
  Wrench,
  X
} from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { useAuth } from '../../context/AuthContext';
import { Track } from '../../types';

interface TradeTrackDetailViewProps {
  initialTrackId?: string;
  onBack?: () => void;
}

const getTradeIcon = (trackId: string) => {
  switch (trackId) {
    case 'mechanical-fitting':
      return Wrench;
    case 'welding':
      return Flame;
    case 'boilermaker':
      return Hammer;
    case 'motor-diesel-mechanic':
      return Gauge;
    default:
      return Wrench;
  }
};

export const TradeTrackDetailView: React.FC<TradeTrackDetailViewProps> = ({
  initialTrackId,
  onBack
}) => {
  const {
    tracks,
    userProgress,
    setActiveTrackId,
    openLesson,
    setCurrentTab,
    updateLearningContext,
    activeLearningLanguage
  } = useLearning();
  const { user } = useAuth();

  const tradeTracks = useMemo(
    () => tracks.filter((t) => t.category === 'trade'),
    [tracks]
  );

  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    initialTrackId && tradeTracks.some((t) => t.id === initialTrackId)
      ? initialTrackId
      : tradeTracks[0]?.id || 'mechanical-fitting'
  );
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const activeTradeTrack: Track | undefined =
    tradeTracks.find((t) => t.id === (initialTrackId || selectedTrackId)) || tradeTracks[0];

  if (!activeTradeTrack) {
    return null;
  }

  const allLessons = activeTradeTrack.modules.flatMap((m) => m.lessons);
  const completedCount = allLessons.filter((l) =>
    userProgress.completedLessonIds.includes(l.id)
  ).length;
  const totalLessons = allLessons.length;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const isTrackComplete = totalLessons > 0 && completedCount === totalLessons;

  const firstUncompletedLesson =
    allLessons.find((l) => !userProgress.completedLessonIds.includes(l.id)) || allLessons[0];

  const quizScores = allLessons
    .map((l) => userProgress.lessonQuizScores[l.id])
    .filter((s): s is number => typeof s === 'number');
  const avgQuizScore =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((acc, val) => acc + val, 0) / quizScores.length)
      : 100;

  const Icon = getTradeIcon(activeTradeTrack.id);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      setCurrentTab('learn');
    }
  };

  const handleOpenTradeLesson = (lessonId: string) => {
    setActiveTrackId(activeTradeTrack.id);
    openLesson(lessonId);
  };

  const handleAskTutorForTrade = () => {
    updateLearningContext({
      educationLevel: 'Trade / Career Skills',
      gradeOrProgramme: 'Trade / Career Skills',
      subject: activeTradeTrack.title,
      topic: firstUncompletedLesson?.title || activeTradeTrack.title,
      language: activeLearningLanguage,
      mode: 'explain'
    });
    setCurrentTab('tutor');
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F8FAFC] pb-24 md:pb-16">
      {/* Top Sticky Header */}
      <div className="bg-[#141414] border-b border-[#262626] sticky top-0 z-20 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-[#FACC15] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#FACC15]" />
            <span>Back to Learn Hub</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-mono font-semibold text-[#FACC15]">
              Trade / Career Skills · {activeTradeTrack.title}
            </span>
            <button
              type="button"
              onClick={handleAskTutorForTrade}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black text-black bg-[#FACC15] hover:bg-yellow-400 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>Ask AI Tutor</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Track Selector Pills when browsing /trade */}
        {!initialTrackId && tradeTracks.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {tradeTracks.map((tr) => {
              const isSelected = tr.id === activeTradeTrack.id;
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setSelectedTrackId(tr.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FACC15] text-black shadow-[0_0_12px_rgba(250,204,21,0.35)]'
                      : 'bg-[#141417] text-slate-300 border border-[#262626] hover:border-[#FACC15]/50'
                  }`}
                >
                  {tr.title}
                </button>
              );
            })}
          </div>
        )}

        {/* Hero Summary Card */}
        <section className="bg-[#141417] border border-[#262626] rounded-3xl p-5 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-black flex items-center justify-center font-bold shadow-xs shrink-0">
                  <Icon className="w-6 h-6 text-black" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FACC15] block">
                    Trade / Career Skills · Learnership Ready
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-black text-white">
                    {activeTradeTrack.title}
                  </h1>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeTradeTrack.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 text-[#FACC15]">
                  <BookOpen className="w-3.5 h-3.5" />
                  {totalLessons} Lessons
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
                  {activeTradeTrack.durationHours} Hours
                </span>
                <span>·</span>
                <span>English Terms + SA Home-Language Explanations</span>
              </div>
            </div>

            {/* Progress & Primary CTAs */}
            <div className="w-full lg:w-80 bg-[#18181B] border border-[#262626] rounded-2xl p-4 sm:p-5 space-y-4 shrink-0">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">Track Progress</span>
                  <span className="font-mono font-bold text-[#FACC15]">
                    {completedCount}/{totalLessons} ({progressPct}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-[#262626] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FACC15] rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {firstUncompletedLesson && (
                <button
                  type="button"
                  onClick={() => handleOpenTradeLesson(firstUncompletedLesson.id)}
                  className="w-full py-3 px-4 bg-[#FACC15] hover:bg-yellow-400 text-black font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                >
                  <Play className="w-4 h-4 text-black" />
                  <span>
                    {completedCount === 0
                      ? 'Start Lesson 1'
                      : isTrackComplete
                      ? 'Review Lesson 1'
                      : `Continue (${completedCount + 1}/${totalLessons})`}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={handleAskTutorForTrade}
                className="w-full py-2.5 px-4 bg-[#1E1E22] hover:bg-[#2A2A2E] text-white border border-[#333] rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>Practice Trade Terms in AI Tutor</span>
              </button>
            </div>
          </div>
        </section>

        {/* Track Completion Certificate Banner */}
        <section
          className={`rounded-3xl p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isTrackComplete
              ? 'bg-[#FACC15]/10 border-[#FACC15]/50'
              : 'bg-[#141417] border-[#262626]'
          }`}
        >
          <div className="flex items-start gap-3.5">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                isTrackComplete ? 'bg-[#FACC15] text-black' : 'bg-[#1E1E22] text-[#FACC15]'
              }`}
            >
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-white">
                {isTrackComplete
                  ? `Certificate Ready: ${activeTradeTrack.title}`
                  : `${activeTradeTrack.title} Completion Certificate`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {isTrackComplete
                  ? `All ${totalLessons} lessons completed! Open and print your Nexovian Trade Skills certificate.`
                  : `Complete all ${totalLessons} lessons (${completedCount}/${totalLessons} done) to unlock your Track Completion Certificate.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!isTrackComplete}
            onClick={() => setShowCertificateModal(true)}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 shrink-0 transition-all ${
              isTrackComplete
                ? 'bg-[#FACC15] hover:bg-yellow-400 text-black cursor-pointer shadow-md'
                : 'bg-[#1E1E22] text-slate-500 border border-[#262626] cursor-not-allowed'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isTrackComplete ? 'View Certificate' : `${completedCount}/${totalLessons} Lessons`}</span>
          </button>
        </section>

        {/* Lessons List grouped by Module */}
        <section className="space-y-6">
          {activeTradeTrack.modules.map((mod, mIdx) => (
            <div key={mod.id} className="bg-[#141417] border border-[#262626] rounded-3xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FACC15]">
                  Module {mIdx + 1}
                </span>
                <h2 className="font-display text-lg font-bold text-white mt-0.5">
                  {mod.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">{mod.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mod.lessons.map((lesson, idx) => {
                  const lessonNumber =
                    activeTradeTrack.modules
                      .slice(0, mIdx)
                      .reduce((sum, prev) => sum + prev.lessons.length, 0) +
                    idx +
                    1;
                  const isDone = userProgress.completedLessonIds.includes(lesson.id);
                  const savedScore = userProgress.lessonQuizScores[lesson.id];

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleOpenTradeLesson(lesson.id)}
                      className={`text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                        isDone
                          ? 'bg-[#18181B] border-[#FACC15]/40 hover:border-[#FACC15]'
                          : 'bg-[#18181B] border-[#262626] hover:border-[#FACC15]/60'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-mono font-black shrink-0 ${
                            isDone
                              ? 'bg-[#FACC15] text-black'
                              : 'bg-[#222228] text-[#FACC15] border border-[#333]'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-4 h-4 text-black" /> : lessonNumber}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                            {lesson.title}
                          </h3>
                          <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                            {lesson.subtitle}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px] font-mono text-slate-400">
                            <span>{lesson.durationMinutes} min</span>
                            <span>·</span>
                            <span>{lesson.quiz?.length || 5} Quiz Qs</span>
                            {lesson.practicalTask && (
                              <>
                                <span>·</span>
                                <span className="text-[#FACC15]">Practical Task</span>
                              </>
                            )}
                            {typeof savedScore === 'number' && (
                              <>
                                <span>·</span>
                                <span className="text-emerald-400 font-bold">Quiz {savedScore}%</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Track Completion Certificate Modal */}
      {showCertificateModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-[#141417] border-2 border-[#FACC15] rounded-3xl p-6 sm:p-8 text-center relative shadow-2xl space-y-5">
            <button
              type="button"
              onClick={() => setShowCertificateModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-[#1E1E22] text-slate-300 hover:text-white cursor-pointer"
              aria-label="Close Certificate"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 rounded-2xl bg-[#FACC15] text-black flex items-center justify-center mx-auto shadow-lg">
              <Award className="w-9 h-9 text-black" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FACC15]">
                Nexovian Academy · Certificate of Completion
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                {activeTradeTrack.title}
              </h2>
              <p className="text-xs text-slate-400">Trade / Career Skills Pathway</p>
            </div>

            <div className="py-4 border-y border-[#262626] space-y-2">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-mono">
                Awarded To
              </p>
              <p className="text-xl font-bold text-white">
                {user?.name || user?.email || 'Nexovian Learner'}
              </p>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                For successfully completing all {totalLessons} technical workshop lessons, multilingual trade terms, and practical safety assessments in{' '}
                <strong className="text-[#FACC15]">{activeTradeTrack.title}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-[#18181B] border border-[#262626] rounded-xl p-3">
                <span className="block text-slate-400">Lessons</span>
                <span className="font-mono font-bold text-white">{completedCount}/{totalLessons}</span>
              </div>
              <div className="bg-[#18181B] border border-[#262626] rounded-xl p-3">
                <span className="block text-slate-400">Quiz Avg</span>
                <span className="font-mono font-bold text-[#FACC15]">{avgQuizScore}%</span>
              </div>
              <div className="bg-[#18181B] border border-[#262626] rounded-xl p-3">
                <span className="block text-slate-400">Issued</span>
                <span className="font-mono font-bold text-white">
                  {new Date().toLocaleDateString('en-ZA')}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-[#FACC15] hover:bg-yellow-400 text-black font-black rounded-xl text-xs flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save Certificate</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCertificateModal(false)}
                className="px-5 py-2.5 bg-[#1E1E22] hover:bg-[#2A2A2E] text-white font-bold rounded-xl text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TradeTrackDetailView;
