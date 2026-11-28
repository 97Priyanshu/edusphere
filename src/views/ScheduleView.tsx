import React, { useState } from 'react';
import { EXAM_DATE_SHEET, WEEKLY_SCHEDULE } from '../data/studentData';
import { MsIcon } from '../components/Icons';
import { Modal } from '../components/Modal';

interface ScheduleViewProps {
  alertsEnabled: boolean;
  onToggleAlerts: () => void;
  circularSaved: boolean;
  onToggleCircularSaved: () => void;
  onOpenLibraryBook: (bookId: string) => void;
  onShowToast: (msg: string) => void;
}

export function ScheduleView({
  alertsEnabled,
  onToggleAlerts,
  circularSaved,
  onToggleCircularSaved,
  onOpenLibraryBook,
  onShowToast,
}: ScheduleViewProps) {
  const [selectedDayId, setSelectedDayId] = useState<string>('thu');
  const [section, setSection] = useState<'Class 10-A' | 'Class 10-B'>('Class 10-A');
  const [downloadState, setDownloadState] = useState<'idle' | 'generating' | 'done'>('idle');
  const [dateSheetOpen, setDateSheetOpen] = useState(false);

  const activeDay =
    WEEKLY_SCHEDULE.find((d) => d.id === selectedDayId) || WEEKLY_SCHEDULE[3];

  const handleDownloadTimetable = () => {
    if (downloadState !== 'idle') return;
    setDownloadState('generating');
    setTimeout(() => {
      const content = [
        `EduSphere Timetable — ${section} (CBSE Semester 1)`,
        `Day: ${activeDay.fullDay}, Oct ${activeDay.dateNum} (${activeDay.hoursSpan})`,
        '',
        ...activeDay.periods.map(
          (p) => `${p.timeRange} | ${p.title}${p.room ? ` (${p.room})` : ''}`
        ),
      ].join('\n');

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `EduSphere_${section.replace(/\s+/g, '_')}_${activeDay.shortDay}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadState('done');
      onShowToast(`Timetable downloaded for ${section}`);
      setTimeout(() => setDownloadState('idle'), 2200);
    }, 650);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Top Academic Bar + Examination Bulletin */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Academic Context Card */}
        <section className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05),0_2px_6px_-1px_rgba(30,27,75,0.03)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary shrink-0">
                <MsIcon name="calendar_view_week" className="text-[22px]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[20px] leading-7 font-bold text-primary">
                    {section}
                  </span>
                  <span className="font-label text-[11px] font-bold text-secondary">
                    CBSE
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant truncate tabular-nums">
                  {section === 'Class 10-A'
                    ? 'Roll No. Range: 101-142 · Room 204'
                    : 'Roll No. Range: 143-184 · Room 206'}
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Switch Class"
              onClick={() => {
                const next = section === 'Class 10-A' ? 'Class 10-B' : 'Class 10-A';
                setSection(next);
                onShowToast(`Switched timetable to ${next}`);
              }}
              className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-colors shrink-0"
            >
              <MsIcon name="swap_vert" className="text-[20px]" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-surface-container gap-2">
            <span className="font-label text-[11px] text-on-surface font-semibold truncate">
              Semester 1 · Term Timetable
            </span>
            <button
              type="button"
              onClick={handleDownloadTimetable}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-secondary hover:bg-secondary hover:text-on-secondary transition-all font-label text-[12px] font-semibold active:scale-95 shadow-sm whitespace-nowrap shrink-0"
            >
              <MsIcon
                name={
                  downloadState === 'generating'
                    ? 'refresh'
                    : downloadState === 'done'
                    ? 'check'
                    : 'file_download'
                }
                className={`text-[16px] ${
                  downloadState === 'generating' ? 'animate-spin' : ''
                }`}
              />
              <span>
                {downloadState === 'generating'
                  ? 'Generating...'
                  : downloadState === 'done'
                  ? 'Downloaded!'
                  : 'Download PDF'}
              </span>
            </button>
          </div>
        </section>

        {/* Examination Bulletin Notice */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-xl bg-gradient-to-r from-primary-container to-secondary p-4 text-on-secondary shadow-lg flex flex-col justify-center">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-surface-container-lowest/10 pointer-events-none blur-xl" />
          <div className="flex items-start gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg bg-surface-container-lowest/15 backdrop-blur-md flex items-center justify-center shrink-0 text-tertiary-fixed">
              <MsIcon name="campaign" className="text-[24px]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 font-label text-[11px]">
                <span className="text-tertiary-fixed font-bold uppercase tracking-wide">
                  Circular #42
                </span>
                <span aria-hidden="true" className="text-surface-container-highest/60">·</span>
                <span className="text-surface-container-highest">Oct 24 - 31</span>
              </div>
              <h2 className="text-[16px] leading-snug text-on-secondary font-bold mt-1">
                Next Week Pre-Board Midterm Examination Schedule Announced
              </h2>
              <p className="text-[12px] text-surface-container-highest mt-0.5 line-clamp-2">
                CBSE practical submissions and written timetable for all 5 core subjects have been published.
              </p>
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDateSheetOpen(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed font-label text-[12px] font-bold hover:bg-tertiary-fixed-dim transition-colors shadow-sm inline-flex items-center gap-1 active:scale-95 whitespace-nowrap"
                >
                  <span>View Date Sheet</span>
                  <MsIcon name="arrow_forward" className="text-[15px]" />
                </button>
                <button
                  type="button"
                  onClick={onToggleCircularSaved}
                  className="text-surface-container-highest hover:text-on-secondary font-label text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap"
                >
                  <MsIcon
                    name={circularSaved ? 'bookmark' : 'bookmark_border'}
                    filled={circularSaved}
                    className="text-[17px]"
                  />
                  <span>{circularSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Horizontal Day Strip Selector */}
      <section className="w-full overflow-x-auto no-scrollbar py-1">
        <div className="flex items-center md:grid md:grid-cols-6 gap-2 min-w-max md:min-w-0">
          {WEEKLY_SCHEDULE.map((day) => {
            const isSelected = day.id === activeDay.id;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayId(day.id)}
                className={`relative flex flex-col items-center justify-center w-16 md:w-auto py-2.5 rounded-xl transition-all active:scale-95 min-h-[68px] ${
                  isSelected
                    ? 'bg-secondary text-on-secondary shadow-md'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container shadow-sm'
                }`}
              >
                {day.isToday && (
                  <span
                    className={`font-label text-[9px] font-bold uppercase tracking-wider mb-0.5 ${
                      isSelected ? 'text-tertiary-fixed' : 'text-secondary'
                    }`}
                  >
                    Today
                  </span>
                )}
                <span
                  className={`font-label text-[10px] uppercase tracking-wider font-bold ${
                    isSelected ? 'text-surface-container-highest' : 'text-outline'
                  }`}
                >
                  {day.shortDay}
                </span>
                <span className="text-[17px] font-extrabold mt-0.5 leading-none tabular-nums">
                  {day.dateNum}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1 ${
                    isSelected
                      ? 'bg-on-secondary'
                      : day.hasDot
                      ? 'bg-secondary-container'
                      : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Timeline Header */}
      <section className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="text-[20px] leading-7 font-bold text-primary truncate">
            {activeDay.fullDay} Schedule
          </h3>
          <span className="font-label text-[11px] font-bold text-secondary whitespace-nowrap">
            · {activeDay.summaryTag}
          </span>
        </div>
        <span className="font-label text-[12px] text-on-surface-variant flex items-center gap-1 whitespace-nowrap shrink-0 tabular-nums">
          <MsIcon name="schedule" className="text-[16px] text-secondary" />
          <span>{activeDay.hoursSpan}</span>
        </span>
      </section>

      {/* Vertical Timeline Schedule Cards */}
      <section className="flex flex-col gap-3 relative">
        <div
          aria-hidden="true"
          className="absolute left-[15px] top-6 bottom-6 w-0.5 bg-surface-container-highest pointer-events-none"
        />

        {activeDay.periods.map((period) => {
          if (period.type === 'break') {
            return (
              <div key={period.id} className="relative flex items-start gap-3 z-10">
                <div className="w-8 h-8 rounded-full bg-surface-container text-on-tertiary-container flex items-center justify-center shrink-0 mt-2 ring-4 ring-surface">
                  <MsIcon name={period.icon} className="text-[18px]" />
                </div>
                <div className="flex-1 bg-surface-container-low rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-lg shrink-0" aria-hidden="true">
                      {period.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] text-primary font-bold truncate">
                        {period.title}
                      </p>
                      <p className="text-[11px] text-on-surface-variant truncate">
                        {period.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-[11px] text-secondary font-semibold bg-surface-container-lowest px-2.5 py-1 rounded-lg shadow-xs whitespace-nowrap shrink-0 tabular-nums">
                    {period.timeRange}
                  </span>
                </div>
              </div>
            );
          }

          const isLive = period.statusVariant === 'live';
          const isCompleted = period.statusVariant === 'completed';
          const isUpcoming = period.statusVariant === 'upcoming';
          const isClub = period.statusVariant === 'club';

          return (
            <div key={period.id} className="relative flex items-start gap-3 z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-3 ring-4 ring-surface shadow-md ${
                  isLive
                    ? 'bg-secondary text-on-secondary'
                    : isCompleted
                    ? 'bg-surface-container-high text-secondary'
                    : isUpcoming || isClub
                    ? 'bg-surface-container-lowest text-secondary'
                    : 'bg-surface-container-lowest text-on-surface-variant'
                }`}
              >
                <MsIcon name={period.icon} className="text-[18px]" />
              </div>

              <div
                className={`flex-1 bg-surface-container-lowest rounded-xl p-4 transition-shadow ${
                  isLive
                    ? 'shadow-[0_12px_28px_-4px_rgba(15,23,42,0.08),0_4px_10px_-2px_rgba(37,99,235,0.08)] border border-secondary/35'
                    : 'shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-outline-variant/20 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-label text-[12px] font-bold tabular-nums ${
                      isLive || isUpcoming || isClub
                        ? 'text-secondary'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {period.timeRange}
                  </span>
                  <span
                    className={`font-label text-[11px] font-bold whitespace-nowrap flex items-center gap-1 ${
                      isLive
                        ? 'bg-secondary text-on-secondary px-2.5 py-0.5 rounded-md'
                        : isCompleted
                        ? 'text-secondary'
                        : isUpcoming || isClub
                        ? 'text-secondary'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {isCompleted && <MsIcon name="done_all" className="text-[14px]" />}
                    <span>{period.durationOrStatus}</span>
                  </span>
                </div>

                <h4
                  className={`font-bold text-primary mt-1 ${
                    isLive ? 'text-[18px] leading-6' : 'text-[16px] leading-[22px]'
                  }`}
                >
                  {period.title}
                </h4>

                {period.subtitle && period.type === 'period' && (
                  <p className="text-[12px] text-secondary font-medium mt-0.5">
                    {period.subtitle}
                  </p>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-y-1 gap-x-4 text-on-surface-variant text-[12px]">
                  {period.instructor && (
                    <span className="flex items-center gap-1">
                      <MsIcon
                        name={isLive ? 'school' : isClub ? 'sports' : 'person_outline'}
                        className={`text-[16px] ${isLive ? 'text-secondary' : 'text-outline'}`}
                      />
                      <span className={isLive ? 'font-semibold text-on-surface' : ''}>
                        {period.instructor}
                      </span>
                    </span>
                  )}
                  {period.room && (
                    <span
                      className={`flex items-center gap-1 ${
                        isUpcoming ? 'text-secondary font-semibold' : ''
                      }`}
                    >
                      <MsIcon
                        name={period.roomIcon || 'meeting_room'}
                        className={`text-[16px] ${
                          isLive || isUpcoming ? 'text-secondary' : 'text-outline'
                        }`}
                      />
                      <span>{period.room}</span>
                    </span>
                  )}
                  {period.subtitle && period.type === 'assembly' && (
                    <span className="flex items-center gap-1">
                      <MsIcon name="groups" className="text-[16px] text-outline" />
                      <span>{period.subtitle}</span>
                    </span>
                  )}
                </div>

                {period.topicNote && (
                  <div className="mt-2.5 pt-2 flex flex-wrap items-center justify-between gap-2 text-on-surface-variant font-label text-[11px] border-t border-surface-container">
                    <span>{period.topicNote}</span>
                    {period.homeworkNote && (
                      <span className="text-secondary font-semibold">
                        {period.homeworkNote}
                      </span>
                    )}
                  </div>
                )}

                {period.note && (
                  <p className="mt-2.5 text-[12px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <MsIcon name="info" className="text-[15px] text-on-tertiary-container shrink-0" />
                    <span>{period.note}</span>
                  </p>
                )}

                {period.currentChapterTitle && (
                  <div className="mt-3 bg-surface-container-low rounded-lg p-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <MsIcon name="assignment" className="text-secondary text-[20px] shrink-0" />
                      <div className="leading-tight min-w-0">
                        <span className="font-label text-[10px] text-on-surface-variant block">
                          Current Chapter
                        </span>
                        <span className="font-label text-[12px] text-primary font-bold truncate block">
                          {period.currentChapterTitle}
                        </span>
                      </div>
                    </div>
                    {period.linkedBookId && (
                      <button
                        type="button"
                        onClick={() => onOpenLibraryBook(period.linkedBookId!)}
                        className="px-3 py-1.5 rounded-lg bg-secondary hover:bg-primary text-on-secondary font-label text-[11px] font-bold transition-colors whitespace-nowrap shrink-0"
                      >
                        Open Book
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Timetable Alerts Strip */}
      <section className="pt-1">
        <div className="bg-surface-container-low rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-secondary shrink-0">
              <MsIcon name="notifications_active" className="text-[20px]" />
            </div>
            <div className="min-w-0">
              <span className="text-[15px] text-primary font-bold block">
                Timetable Alerts
              </span>
              <span className="text-[12px] text-on-surface-variant block truncate">
                Notify 5 mins before period changes
              </span>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={alertsEnabled}
            aria-label="Toggle timetable alerts"
            onClick={onToggleAlerts}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
              alertsEnabled ? 'bg-secondary' : 'bg-surface-container-highest'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                alertsEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Pre-Board Exam Date Sheet Modal */}
      <Modal
        open={dateSheetOpen}
        onClose={() => setDateSheetOpen(false)}
        title="Pre-Board Midterm Date Sheet"
        subtitle="Circular #42 · Oct 24 – Oct 31, 2024"
      >
        <div className="space-y-2.5">
          {EXAM_DATE_SHEET.map((exam) => (
            <div
              key={exam.date}
              className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-label text-[11px] font-bold text-secondary">
                  {exam.date}
                </p>
                <p className="text-[14px] font-bold text-primary truncate">
                  {exam.subject}
                </p>
                <p className="text-[12px] text-on-surface-variant tabular-nums">
                  {exam.time}
                </p>
              </div>
              <span className="font-label text-[11px] font-bold text-primary bg-surface-container-lowest px-2.5 py-1 rounded-lg shrink-0">
                {exam.room}
              </span>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
