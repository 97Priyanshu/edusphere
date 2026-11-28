import React, { useState } from 'react';
import { DAILY_FLASHCARDS, SUBJECT_COURSES } from '../data/studentData';
import { SubjectCategory, SubjectCourse } from '../types';
import { MsIcon } from '../components/Icons';
import { Modal } from '../components/Modal';

interface ClassesViewProps {
  rsvpActive: boolean;
  onToggleRsvp: () => void;
  onShowToast: (msg: string) => void;
}

const FILTER_TABS: { id: SubjectCategory; label: string }[] = [
  { id: 'all', label: 'All Subjects (5)' },
  { id: 'sciences', label: 'Sciences & Math' },
  { id: 'languages', label: 'Languages' },
  { id: 'social', label: 'Commerce & Social' },
];

export function ClassesView({
  rsvpActive,
  onToggleRsvp,
  onShowToast,
}: ClassesViewProps) {
  const [category, setCategory] = useState<SubjectCategory>('all');
  const [resourceSubject, setResourceSubject] = useState<SubjectCourse | null>(null);
  const [syllabusSubject, setSyllabusSubject] = useState<SubjectCourse | null>(null);
  const [liveSubject, setLiveSubject] = useState<SubjectCourse | null>(null);
  const [doubtSubject, setDoubtSubject] = useState<SubjectCourse | null>(null);
  const [doubtText, setDoubtText] = useState('');
  const [flashcardsOpen, setFlashcardsOpen] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const visibleCourses =
    category === 'all'
      ? SUBJECT_COURSES
      : SUBJECT_COURSES.filter((c) => c.category === category);

  const currentFlashcard = DAILY_FLASHCARDS[cardIndex];

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      {/* Class Context Bar & Live Doubt Session Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary-fixed text-secondary shrink-0">
              <MsIcon name="school" className="text-[19px]" />
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-[10px] text-secondary uppercase tracking-wider font-bold">
                Current Enrolment
              </span>
              <span className="text-[16px] leading-tight text-on-surface font-bold truncate">
                Class 10 · Section A (2024-25)
              </span>
            </div>
          </div>
          <span className="font-label text-[11px] font-bold text-secondary bg-surface-container-high px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
            Term 2 Active
          </span>
        </div>

        <div className="lg:col-span-7 relative overflow-hidden rounded-xl bg-primary text-on-primary shadow-lg p-4 flex items-center justify-between gap-3">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-secondary/30 blur-2xl pointer-events-none" />
          <div className="flex items-start gap-2.5 z-10 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-tertiary-container text-tertiary-fixed flex items-center justify-center shrink-0 shadow-sm">
              <MsIcon name="live_tv" filled className="text-[22px] text-tertiary-fixed-dim" />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 font-label text-[10px] font-bold">
                <span className="text-rose-300 uppercase tracking-wider">Live Soon</span>
                <span aria-hidden="true" className="text-primary-fixed-dim">·</span>
                <span className="text-primary-fixed-dim">Today · 4:30 PM</span>
              </div>
              <p className="text-[14px] text-surface-bright font-bold truncate mt-0.5">
                Live Doubt Clearing Session
              </p>
              <p className="text-[12px] text-on-primary-container truncate">
                CBSE Quadratic Equations with Mathematics Faculty
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleRsvp}
            className={`z-10 shrink-0 px-3.5 py-2 rounded-lg font-label text-[12px] font-bold active:scale-95 transition-all flex items-center gap-1 shadow-sm whitespace-nowrap ${
              rsvpActive
                ? 'bg-emerald-500 text-white'
                : 'bg-secondary text-on-secondary hover:bg-secondary-container'
            }`}
          >
            <span>{rsvpActive ? 'RSVP Confirmed' : 'RSVP'}</span>
            <MsIcon name={rsvpActive ? 'check' : 'arrow_forward'} className="text-[15px]" />
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
        {FILTER_TABS.map((tab) => {
          const isActive = tab.id === category;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-4 py-2 rounded-lg font-label text-[12px] font-bold whitespace-nowrap shrink-0 transition-all min-h-[40px] ${
                isActive
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Subject Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleCourses.map((course) => (
          <article
            key={course.id}
            className="rounded-2xl bg-surface-container-lowest shadow-md overflow-hidden flex flex-col transition-shadow hover:shadow-lg"
          >
            {/* Gradient Header Strip */}
            <div className={`h-2 w-full bg-gradient-to-r ${course.stripGradient}`} />

            <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-3">
                {/* Subject Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center shrink-0 shadow-inner ${course.iconColorClass}`}
                    >
                      <MsIcon name={course.icon} className="text-[26px]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-[20px] leading-7 text-on-surface font-bold truncate">
                          {course.name}
                        </h2>
                        <span className="font-label text-[11px] font-bold text-secondary">
                          {course.code}
                        </span>
                      </div>
                      <span className="text-[12px] text-on-surface-variant">
                        {course.subtitle}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSyllabusSubject(course)}
                    aria-label={`View ${course.name} syllabus`}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shrink-0"
                  >
                    <MsIcon name="more_vert" className="text-[20px]" />
                  </button>
                </div>

                {/* Instructor Profile Details */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container-low">
                  <div className="flex -space-x-2.5 shrink-0">
                    {course.faculty.map((f) => (
                      <div
                        key={f.name}
                        className={`w-10 h-10 rounded-full ring-2 ring-surface-container-lowest flex items-center justify-center font-bold text-[12px] shadow-sm ${f.accentBg} ${f.accentText}`}
                      >
                        {f.initials}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-[15px] leading-5 text-on-surface font-semibold truncate">
                      {course.isTeam ? 'Dr. N. Kulkarni & Mrs. S. Rao' : course.faculty[0].name}
                    </span>
                    <span className="font-label text-[11px] text-on-surface-variant truncate">
                      {course.facultySubtitle}
                    </span>
                  </div>
                  <MsIcon
                    name={course.isTeam ? 'groups' : 'verified'}
                    className="text-secondary text-[20px] shrink-0"
                  />
                </div>

                {/* Chapter Progress */}
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <div className="flex items-center justify-between text-[12px] gap-2">
                    <span className="text-on-surface font-semibold flex items-center gap-1.5 truncate">
                      <MsIcon
                        name={course.chapterIcon}
                        className={`text-[16px] shrink-0 ${course.accentColorClass}`}
                      />
                      <span className="truncate">{course.currentChapter}</span>
                    </span>
                    <span className={`${course.accentColorClass} font-bold shrink-0 tabular-nums`}>
                      {course.progress}% Done
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${course.progressBarClass}`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                {/* Schedule Strip */}
                <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-surface-container text-on-surface font-label text-[11px]">
                  <div className="flex items-center gap-1.5 truncate">
                    <MsIcon
                      name={course.nextClassIcon}
                      className={`text-[16px] shrink-0 ${course.accentColorClass}`}
                    />
                    <span className={`font-bold shrink-0 ${course.accentColorClass}`}>
                      Next Class:
                    </span>
                    <span className="truncate">{course.nextClass}</span>
                  </div>
                  {course.primaryQuickActionLabel && (
                    <button
                      type="button"
                      onClick={() => setResourceSubject(course)}
                      className="text-secondary font-bold hover:underline shrink-0 whitespace-nowrap"
                    >
                      {course.primaryQuickActionLabel}
                    </button>
                  )}
                </div>

                {/* Action Buttons */}
                {course.actionButtons && (
                  <div className="grid grid-cols-3 gap-2">
                    {course.actionButtons.map((btn) => {
                      const variantClass =
                        btn.variant === 'primary'
                          ? 'bg-primary hover:bg-primary-container text-on-primary shadow-sm'
                          : btn.variant === 'secondaryFixed'
                          ? 'bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed-variant'
                          : 'bg-surface-container hover:bg-surface-container-high text-primary';

                      return (
                        <button
                          key={btn.label}
                          type="button"
                          onClick={() => {
                            if (btn.actionType === 'live') {
                              setLiveSubject(course);
                            } else if (btn.actionType === 'doubt') {
                              setDoubtSubject(course);
                              setDoubtText('');
                            } else {
                              setResourceSubject(course);
                            }
                          }}
                          className={`py-2.5 px-2 rounded-lg font-label text-[11px] font-semibold flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all text-center min-h-[52px] ${variantClass}`}
                        >
                          <MsIcon name={btn.icon} className="text-[18px]" />
                          <span className="truncate w-full">{btn.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Daily Chapter Flashcards Card */}
      <div className="p-4 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
            <MsIcon name="quiz" className="text-[22px]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[15px] text-on-surface font-bold leading-tight truncate">
              Daily Chapter Flashcards
            </span>
            <span className="text-[12px] text-on-surface-variant truncate">
              {DAILY_FLASHCARDS.length} Quick concept questions ready for review
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setCardIndex(0);
            setCardFlipped(false);
            setFlashcardsOpen(true);
          }}
          className="px-4 py-2 rounded-lg bg-secondary hover:bg-primary text-on-secondary font-label text-[12px] font-bold whitespace-nowrap shrink-0 active:scale-95 transition-all"
        >
          Practice
        </button>
      </div>

      {/* Subject Resources Modal */}
      <Modal
        open={Boolean(resourceSubject)}
        onClose={() => setResourceSubject(null)}
        title={resourceSubject ? `${resourceSubject.name} Study Materials` : ''}
        subtitle={resourceSubject?.currentChapter}
      >
        {resourceSubject && (
          <div className="space-y-2.5">
            {resourceSubject.resources.map((res) => (
              <div
                key={res.id}
                className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="font-label text-[10px] font-bold text-secondary uppercase">
                    {res.type} · {res.chapter}
                  </span>
                  <p className="text-[14px] font-bold text-primary truncate">
                    {res.title}
                  </p>
                  <p className="text-[12px] text-on-surface-variant tabular-nums">
                    {res.sizeOrDuration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onShowToast(`Opened ${res.title}`);
                    setResourceSubject(null);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-primary text-on-primary text-[12px] font-bold shrink-0"
                >
                  Open
                </button>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Syllabus Overview Modal */}
      <Modal
        open={Boolean(syllabusSubject)}
        onClose={() => setSyllabusSubject(null)}
        title={syllabusSubject ? `${syllabusSubject.name} Syllabus` : ''}
        subtitle={`${syllabusSubject?.code} · CBSE Board Weightage`}
      >
        {syllabusSubject && (
          <div className="space-y-2.5">
            {syllabusSubject.syllabus.map((unit) => (
              <div
                key={unit.unit}
                className="p-3.5 rounded-xl bg-surface-container-low flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-primary">{unit.unit}</p>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Status: {unit.status}
                  </p>
                </div>
                <span className="font-label text-[11px] font-bold text-secondary shrink-0 tabular-nums">
                  {unit.weightage}
                </span>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Live Room Modal */}
      <Modal
        open={Boolean(liveSubject)}
        onClose={() => setLiveSubject(null)}
        title={liveSubject ? `${liveSubject.name} Live Classroom` : ''}
        subtitle={liveSubject?.nextClass}
      >
        {liveSubject && (
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-primary text-on-primary space-y-2 text-center">
              <div className="w-12 h-12 rounded-full bg-secondary/40 flex items-center justify-center mx-auto">
                <MsIcon name="videocam" className="text-[26px]" />
              </div>
              <p className="text-[16px] font-bold">Virtual Classroom Lobby Ready</p>
              <p className="text-[12px] text-primary-fixed-dim">
                Host: {liveSubject.faculty[0].name} · {liveSubject.currentChapter}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onShowToast(`Joined ${liveSubject.name} live room`);
                setLiveSubject(null);
              }}
              className="w-full h-12 rounded-xl bg-secondary hover:bg-primary text-on-secondary font-bold text-[14px] transition-colors"
            >
              Join Audio & Whiteboard Session
            </button>
          </div>
        )}
      </Modal>

      {/* Ask Doubt Modal */}
      <Modal
        open={Boolean(doubtSubject)}
        onClose={() => setDoubtSubject(null)}
        title={doubtSubject ? `Ask ${doubtSubject.faculty[0].name}` : 'Ask Doubt'}
        subtitle={doubtSubject?.currentChapter}
      >
        {doubtSubject && (
          <div className="space-y-4">
            <textarea
              rows={4}
              value={doubtText}
              onChange={(e) => setDoubtText(e.target.value)}
              placeholder={`Describe your question from ${doubtSubject.currentChapter}...`}
              className="w-full p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-[14px] text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <button
              type="button"
              onClick={() => {
                if (!doubtText.trim()) {
                  onShowToast('Please enter your question first');
                  return;
                }
                onShowToast(`Doubt sent to ${doubtSubject.faculty[0].name}`);
                setDoubtSubject(null);
              }}
              className="w-full h-11 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-[14px] transition-colors"
            >
              Send Question to Faculty
            </button>
          </div>
        )}
      </Modal>

      {/* Interactive Flashcards Practice Modal */}
      <Modal
        open={flashcardsOpen}
        onClose={() => setFlashcardsOpen(false)}
        title="Daily Chapter Flashcards"
        subtitle={`Card ${cardIndex + 1} of ${DAILY_FLASHCARDS.length} · ${currentFlashcard.subject}`}
      >
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setCardFlipped((prev) => !prev)}
            className="w-full min-h-[200px] p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container text-left flex flex-col justify-between transition-colors border border-outline-variant/30"
          >
            <div className="flex items-center justify-between text-[11px] font-label font-bold text-secondary uppercase">
              <span>{cardFlipped ? 'Concept Answer' : 'Question Prompt'}</span>
              <span>Tap card to flip</span>
            </div>
            <div className="py-4 space-y-2">
              <p className="text-[16px] leading-snug font-bold text-primary">
                {cardFlipped ? currentFlashcard.answer : currentFlashcard.question}
              </p>
              {cardFlipped && currentFlashcard.formula && (
                <p className="font-mono text-[13px] bg-surface-container-lowest p-2.5 rounded-lg text-secondary font-semibold">
                  {currentFlashcard.formula}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-on-surface-variant">
              <MsIcon name="touch_app" className="text-[16px]" />
              <span>{cardFlipped ? 'Tap to see question' : 'Tap to reveal answer'}</span>
            </div>
          </button>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setCardIndex((prev) =>
                  prev === 0 ? DAILY_FLASHCARDS.length - 1 : prev - 1
                );
                setCardFlipped(false);
              }}
              className="px-4 h-11 rounded-xl bg-surface-container text-primary font-semibold text-[13px]"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                if (cardIndex === DAILY_FLASHCARDS.length - 1) {
                  onShowToast('Daily flashcard deck completed!');
                  setFlashcardsOpen(false);
                } else {
                  setCardIndex((prev) => prev + 1);
                  setCardFlipped(false);
                }
              }}
              className="flex-1 h-11 rounded-xl bg-secondary text-on-secondary font-bold text-[13px]"
            >
              {cardIndex === DAILY_FLASHCARDS.length - 1 ? 'Finish Deck' : 'Next Card'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
