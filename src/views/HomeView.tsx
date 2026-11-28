import React, { useState } from 'react';
import {
  ASSETS,
  ATTENDANCE_SUBJECTS,
  NOTICES_ARCHIVE,
  STUDENT_PROFILE,
  TERM1_RESULTS,
} from '../data/studentData';
import { HomeworkItem, TabId } from '../types';
import { MsIcon, ResilientImage } from '../components/Icons';
import { Modal } from '../components/Modal';

interface HomeViewProps {
  onNavigate: (tab: TabId) => void;
  homeworkList: HomeworkItem[];
  onSubmitHomework: (id: string, fileName: string) => void;
  onSaveDraft: (id: string, note: string) => void;
  feePaid: boolean;
  onPayFee: (method: string) => void;
  sportsRegistered: boolean;
  onToggleSportsReg: () => void;
  onShowToast: (msg: string) => void;
}

export function HomeView({
  onNavigate,
  homeworkList,
  onSubmitHomework,
  onSaveDraft,
  feePaid,
  onPayFee,
  sportsRegistered,
  onToggleSportsReg,
  onShowToast,
}: HomeViewProps) {
  const [feeModalOpen, setFeeModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'netbanking' | 'card'>('upi');
  const [upiId, setUpiId] = useState('sharma.family@okicici');
  const [attendanceModalOpen, setAttendanceModalOpen] = useState(false);
  const [resultsModalOpen, setResultsModalOpen] = useState(false);
  const [homeworkModalOpen, setHomeworkModalOpen] = useState(false);
  const [activeHomework, setActiveHomework] = useState<HomeworkItem | null>(null);
  const [draftText, setDraftText] = useState('');
  const [selectedFile, setSelectedFile] = useState('Aarav_Ex4_3_Solutions.pdf');
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [archiveModalOpen, setArchiveModalOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [pinnedHubIds, setPinnedHubIds] = useState<string[]>([
    'classes',
    'attendance',
    'library',
    'fees',
    'results',
    'homework',
  ]);

  const pendingCount = homeworkList.filter((hw) => hw.status !== 'submitted').length;
  const featuredNotice = NOTICES_ARCHIVE[0];

  const openHomeworkSheet = (hw: HomeworkItem) => {
    setActiveHomework(hw);
    setDraftText(hw.draftNote || '');
    setSelectedFile(hw.attachedFileName || `${hw.subject}_Aarav_Ch10.pdf`);
  };

  const hubItems = [
    {
      id: 'classes',
      title: 'Classes',
      subtitle: 'Math, Sci, Eng',
      icon: 'school',
      boxClass: 'bg-secondary-fixed text-secondary',
      subClass: 'text-on-surface-variant',
      onClick: () => onNavigate('classes'),
    },
    {
      id: 'attendance',
      title: 'Attendance',
      subtitle: `${STUDENT_PROFILE.attendancePct}% Logged`,
      icon: 'fact_check',
      boxClass: 'bg-emerald-100 text-emerald-700',
      subClass: 'text-emerald-700 font-semibold',
      onClick: () => setAttendanceModalOpen(true),
    },
    {
      id: 'library',
      title: 'Library',
      subtitle: 'NCERT & Digital',
      icon: 'auto_stories',
      boxClass: 'bg-indigo-100 text-primary-container',
      subClass: 'text-on-surface-variant',
      onClick: () => onNavigate('library'),
    },
    {
      id: 'fees',
      title: 'Fees',
      subtitle: feePaid ? 'Term 2 Cleared' : '₹12,500 due',
      badge: feePaid ? 'PAID' : 'DUE',
      badgeClass: feePaid
        ? 'bg-emerald-100 text-emerald-800'
        : 'bg-amber-100 text-amber-800',
      icon: 'receipt_long',
      boxClass: feePaid
        ? 'bg-emerald-100 text-emerald-700'
        : 'bg-amber-100 text-amber-700',
      subClass: feePaid ? 'text-emerald-700 font-semibold' : 'text-on-surface-variant',
      onClick: () => setFeeModalOpen(true),
    },
    {
      id: 'results',
      title: 'Results',
      subtitle: `Term 1: ${STUDENT_PROFILE.term1HubScore}`,
      icon: 'grade',
      boxClass: 'bg-purple-100 text-purple-700',
      subClass: 'text-purple-700 font-semibold',
      onClick: () => setResultsModalOpen(true),
    },
    {
      id: 'homework',
      title: 'Homework',
      subtitle: pendingCount > 0 ? 'Pending Tasks' : 'All Submitted',
      countBadge: pendingCount > 0 ? String(pendingCount) : undefined,
      icon: 'assignment',
      boxClass: 'bg-rose-100 text-rose-700',
      subClass: pendingCount > 0 ? 'text-rose-600 font-medium' : 'text-emerald-700 font-semibold',
      onClick: () => setHomeworkModalOpen(true),
    },
  ];

  const visibleHubItems = hubItems.filter((item) => pinnedHubIds.includes(item.id));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      {/* Left / Main Column */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        {/* Top Profile Card */}
        <section className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-4 md:p-5 shadow-md">
          <div className="absolute -right-12 -top-12 w-36 h-36 bg-secondary-fixed/30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-28 h-28 bg-tertiary-fixed/30 rounded-full blur-xl pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-3">
            {/* Greeting & Avatar */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 text-secondary font-label text-[11px] font-semibold">
                  <MsIcon name="event" className="text-[14px]" />
                  <span>Thursday, 17 Oct 2024</span>
                </div>
                <h1 className="text-[24px] leading-8 font-bold text-primary flex items-center gap-1.5">
                  Good Morning, {STUDENT_PROFILE.firstName}!
                </h1>
                <p className="text-[12px] leading-[18px] text-on-surface-variant font-medium">
                  {STUDENT_PROFILE.classSection} · Roll No: {STUDENT_PROFILE.rollNo} ·{' '}
                  <span className="font-bold text-secondary">{STUDENT_PROFILE.board}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                aria-label="View Aarav Sharma profile"
                className="relative shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <ResilientImage
                  src={ASSETS.aaravAvatar}
                  alt="Aarav Sharma student portrait"
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover shadow-sm"
                  fallbackIcon="person"
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full ring-2 ring-surface-container-lowest" />
              </button>
            </div>

            {/* Quick Academic Vital Metric Chips */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAttendanceModalOpen(true)}
                className="bg-surface-container-low hover:bg-surface-container rounded-lg p-2.5 flex flex-col justify-between text-left transition-colors"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                    Attend
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700">Good</span>
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-[16px] leading-[22px] font-bold text-primary tabular-nums">
                    {STUDENT_PROFILE.attendancePct}%
                  </span>
                </div>
                <div className="w-full bg-surface-container-highest rounded-full h-1 mt-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-1 rounded-full"
                    style={{ width: `${STUDENT_PROFILE.attendancePct}%` }}
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('schedule')}
                className="bg-surface-container-low hover:bg-surface-container rounded-lg p-2.5 flex flex-col justify-between text-left transition-colors"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                    Exam
                  </span>
                  <MsIcon name="timer" className="text-secondary text-[14px]" />
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-[16px] leading-[22px] font-bold text-secondary tabular-nums">
                    6 Days
                  </span>
                </div>
                <span className="font-label text-[10px] font-bold text-on-surface-variant truncate w-full">
                  Sci Term 1
                </span>
              </button>

              <button
                type="button"
                onClick={() => setResultsModalOpen(true)}
                className="bg-surface-container-low hover:bg-surface-container rounded-lg p-2.5 flex flex-col justify-between text-left transition-colors"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                    Rank
                  </span>
                  <MsIcon
                    name="workspace_premium"
                    filled
                    className="text-on-tertiary-container text-[14px]"
                  />
                </div>
                <div className="flex items-baseline gap-1 mt-1 tabular-nums">
                  <span className="text-[16px] leading-[22px] font-bold text-primary">
                    {STUDENT_PROFILE.classRank}
                  </span>
                  <span className="font-label text-[10px] font-bold text-on-surface-variant">
                    / {STUDENT_PROFILE.classSize}
                  </span>
                </div>
                <span className="font-label text-[10px] text-emerald-700 font-bold truncate w-full">
                  Top 10%
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Urgent Action / Fee Alert Banner */}
        <section
          className={`rounded-xl p-4 shadow-md relative overflow-hidden ${
            feePaid
              ? 'bg-primary text-on-primary'
              : 'bg-tertiary-container text-on-tertiary'
          }`}
        >
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-tertiary-fixed-dim/10 rounded-full pointer-events-none" />
          <div className="flex items-start justify-between gap-2 relative z-10">
            <div className="flex items-start gap-2.5">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  feePaid
                    ? 'bg-emerald-400 text-primary'
                    : 'bg-tertiary-fixed-dim text-tertiary-container'
                }`}
              >
                <MsIcon
                  name={feePaid ? 'check_circle' : 'account_balance_wallet'}
                  filled
                  className="text-[20px]"
                />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 font-label text-[10px] font-bold uppercase tracking-wider">
                  <span
                    className={
                      feePaid ? 'text-emerald-300' : 'text-tertiary-fixed'
                    }
                  >
                    Term 2 Fee
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-tertiary-fixed-dim font-medium normal-case">
                    {feePaid ? 'Receipt #DPIS-88241' : 'Due: Oct 30'}
                  </span>
                </div>
                <h2 className="text-[16px] leading-[22px] font-bold text-on-tertiary tabular-nums">
                  {feePaid ? '₹12,500 Paid in Full' : '₹12,500 Outstanding'}
                </h2>
                <p className="text-[12px] leading-[18px] text-surface-container-high opacity-90">
                  {feePaid
                    ? 'Tuition, STEM Lab & Activity charges settled for Q3.'
                    : 'Includes Tuition, STEM Lab & Activity charges.'}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-3 pt-2.5 flex items-center justify-between border-t border-white/10 relative z-10">
            <div className="flex items-center gap-1.5 text-surface-container-high font-label text-[11px] font-semibold">
              <MsIcon name="verified_user" className="text-[16px] text-emerald-400" />
              <span>Instant UPI & Netbanking</span>
            </div>
            <button
              type="button"
              onClick={() => setFeeModalOpen(true)}
              className="bg-tertiary-fixed-dim hover:bg-tertiary-fixed text-primary px-4 py-1.5 rounded-lg font-label text-[13px] font-bold shadow-sm active:scale-95 transition-all flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>{feePaid ? 'View Receipt' : 'Pay Now'}</span>
              <MsIcon name="arrow_forward" className="text-[16px]" />
            </button>
          </div>
        </section>

        {/* Quick Access Action Grid (3x2) */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] leading-[22px] font-bold text-primary">
              Academic Hub
            </h2>
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="font-label text-[12px] text-secondary font-semibold hover:underline py-1 px-2"
            >
              Customize
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {visibleHubItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="bg-surface-container-lowest p-3 rounded-xl shadow-sm hover:shadow transition-all flex flex-col justify-between text-left active:scale-[0.98] min-h-[92px]"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${item.boxClass}`}
                >
                  <MsIcon name={item.icon} className="text-[20px]" />
                </div>
                <div className="w-full min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[14px] leading-tight font-bold text-on-surface truncate">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span
                        className={`font-label text-[9px] px-1 rounded font-bold shrink-0 ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {item.countBadge && (
                      <span className="bg-rose-100 text-rose-700 font-label text-[10px] px-1.5 rounded-full font-bold shrink-0 tabular-nums">
                        {item.countBadge}
                      </span>
                    )}
                  </div>
                  <span
                    className={`font-label text-[10px] block truncate mt-0.5 ${item.subClass}`}
                  >
                    {item.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Pending Homework & Deadlines */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] leading-[22px] font-bold text-primary">
                Pending Submissions
              </h2>
              <span className="bg-rose-500 text-white font-label text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center tabular-nums">
                {pendingCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setHomeworkModalOpen(true)}
              className="font-label text-[12px] text-secondary font-semibold hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-2.5">
            {homeworkList.map((hw) => (
              <div
                key={hw.id}
                className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col gap-2.5"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-[11px] font-label font-semibold">
                    <span className="text-secondary font-bold">{hw.subject}</span>
                    <span aria-hidden="true" className="text-outline-variant">·</span>
                    <span
                      className={`flex items-center gap-1 ${
                        hw.status === 'submitted'
                          ? 'text-emerald-700'
                          : hw.isUrgent
                          ? 'text-on-tertiary-container'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {hw.status === 'submitted' ? (
                        <>
                          <MsIcon name="check_circle" className="text-[13px]" />
                          Submitted
                        </>
                      ) : (
                        <>
                          {hw.isUrgent && <MsIcon name="alarm" className="text-[13px]" />}
                          {hw.dueLabel}
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="text-[15px] leading-[22px] font-bold text-primary pt-0.5">
                    {hw.title}
                  </h3>
                  <p className="text-[12px] leading-[18px] text-on-surface-variant">
                    {hw.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-surface-container gap-2">
                  <span
                    className={`font-label text-[11px] flex items-center gap-1 truncate ${
                      hw.status === 'submitted'
                        ? 'text-emerald-700 font-semibold'
                        : hw.status === 'draft'
                        ? 'text-secondary font-semibold'
                        : hw.isUrgent
                        ? 'text-on-surface-variant'
                        : 'text-rose-600 font-semibold'
                    }`}
                  >
                    <MsIcon
                      name={
                        hw.status === 'submitted'
                          ? 'task_alt'
                          : hw.status === 'draft'
                          ? 'edit_note'
                          : hw.hintIcon
                      }
                      className="text-[15px] shrink-0"
                    />
                    <span className="truncate">
                      {hw.status === 'submitted'
                        ? hw.attachedFileName || 'Submission recorded'
                        : hw.status === 'draft'
                        ? 'Draft saved locally'
                        : hw.hint}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => openHomeworkSheet(hw)}
                    className={`px-3.5 py-1.5 rounded-lg font-label text-[12px] font-semibold flex items-center gap-1 active:scale-95 transition-all whitespace-nowrap shrink-0 ${
                      hw.status === 'submitted'
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : hw.isUrgent
                        ? 'bg-primary text-on-primary hover:bg-primary-container'
                        : 'bg-surface-container text-secondary hover:bg-secondary-fixed'
                    }`}
                  >
                    <MsIcon
                      name={
                        hw.status === 'submitted'
                          ? 'visibility'
                          : hw.isUrgent
                          ? 'upload_file'
                          : 'add_a_photo'
                      }
                      className="text-[15px]"
                    />
                    <span>
                      {hw.status === 'submitted'
                        ? 'View'
                        : hw.isUrgent
                        ? 'Submit PDF'
                        : hw.status === 'draft'
                        ? 'Edit Draft'
                        : 'Add Draft'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right Column (Today's Timetable + Notice Board) */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Today's Schedule / Timetable Section */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="text-[16px] leading-[22px] font-bold text-primary truncate">
                Today&apos;s Timetable
              </h2>
              <span className="font-label text-[11px] font-bold text-secondary whitespace-nowrap">
                · Day Order 4
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="font-label text-[12px] text-secondary font-semibold flex items-center hover:underline whitespace-nowrap shrink-0"
            >
              <span>Full Week</span>
              <MsIcon name="chevron_right" className="text-[16px]" />
            </button>
          </div>

          <div className="space-y-2">
            {/* Period 3: In Progress */}
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="w-full text-left bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-secondary/20"
            >
              <div className="flex items-center justify-between mb-1.5 gap-2">
                <div className="flex items-center gap-2 text-[11px] font-label">
                  <span className="text-rose-700 font-bold">In Progress</span>
                  <span aria-hidden="true" className="text-outline-variant">·</span>
                  <span className="text-on-surface-variant font-medium tabular-nums">
                    10:15 AM - 11:00 AM
                  </span>
                </div>
                <span className="font-label text-[11px] bg-surface-container px-2 py-0.5 rounded text-on-surface font-semibold whitespace-nowrap">
                  Room 204
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[15px] leading-[21px] font-bold text-primary truncate">
                    Period 3: Advanced Mathematics
                  </h3>
                  <p className="text-[12px] text-on-surface-variant flex items-center gap-1 pt-0.5 truncate">
                    <MsIcon name="person" className="text-[15px] text-secondary shrink-0" />
                    <span className="truncate">Mr. Rajesh Verma · Trigonometric Identities</span>
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary shrink-0">
                  <MsIcon name="calculate" className="text-[20px]" />
                </div>
              </div>
            </button>

            {/* Period 4: Upcoming */}
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="w-full text-left bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-outline-variant/20"
            >
              <div className="flex items-center justify-between mb-1.5 gap-2">
                <span className="font-label text-[11px] text-on-surface-variant font-medium tabular-nums">
                  11:15 AM - 12:00 PM
                </span>
                <span className="font-label text-[11px] bg-surface-container px-2 py-0.5 rounded text-on-surface font-semibold whitespace-nowrap">
                  Science Lab 2
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[15px] leading-[21px] font-bold text-primary truncate">
                    Period 4: Physics Practical Lab
                  </h3>
                  <p className="text-[12px] text-on-surface-variant flex items-center gap-1 pt-0.5 truncate">
                    <MsIcon name="biotech" className="text-[15px] text-emerald-600 shrink-0" />
                    <span className="truncate">Dr. Neha Kulkarni · Convex Lens Focal Length</span>
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <MsIcon name="science" className="text-[20px]" />
                </div>
              </div>
            </button>

            {/* Period 5: Later */}
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="w-full text-left bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-outline-variant/20 opacity-90"
            >
              <div className="flex items-center justify-between mb-1.5 gap-2">
                <span className="font-label text-[11px] text-on-surface-variant font-medium tabular-nums">
                  12:45 PM - 01:30 PM
                </span>
                <span className="font-label text-[11px] bg-surface-container px-2 py-0.5 rounded text-on-surface font-semibold whitespace-nowrap">
                  Classroom 10-A
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[15px] leading-[21px] font-bold text-primary truncate">
                    Period 5: English Literature
                  </h3>
                  <p className="text-[12px] text-on-surface-variant flex items-center gap-1 pt-0.5 truncate">
                    <MsIcon name="menu_book" className="text-[15px] text-amber-600 shrink-0" />
                    <span className="truncate">Ms. Ananya Roy · Julius Caesar Act III</span>
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                  <MsIcon name="local_library" className="text-[20px]" />
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* School Announcement Banner / Notice */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] leading-[22px] font-bold text-primary">
              Notice Board
            </h2>
            <button
              type="button"
              onClick={() => setArchiveModalOpen(true)}
              className="font-label text-[12px] text-secondary font-semibold hover:underline"
            >
              Archive
            </button>
          </div>

          <div className="relative bg-surface-container-lowest rounded-xl p-4 shadow-sm overflow-hidden flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-8 h-8 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                  <MsIcon name="campaign" className="text-[18px]" />
                </span>
                <div className="min-w-0">
                  <span className="font-label text-[11px] font-bold text-primary block leading-none">
                    {featuredNotice.author}
                  </span>
                  <span className="font-label text-[10px] text-on-surface-variant">
                    {featuredNotice.dispatch}
                  </span>
                </div>
              </div>
              <span className="font-label text-[11px] text-on-surface-variant shrink-0">
                {featuredNotice.date}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-[16px] leading-[22px] font-bold text-primary">
                {featuredNotice.title}
              </h3>
              <p className="text-[12px] leading-[18px] text-on-surface-variant line-clamp-2">
                {featuredNotice.body}
              </p>
            </div>

            <div className="relative h-28 w-full rounded-lg overflow-hidden">
              <ResilientImage
                src={ASSETS.sportsBanner}
                alt="Students running on school athletics track during annual sports meet"
                className="w-full h-full object-cover"
                fallbackIcon="emoji_events"
                fallbackTitle="Annual Sports Meet"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end p-2.5">
                <span className="font-label text-[11px] text-white font-semibold">
                  {featuredNotice.venue}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 gap-2">
              <div className="flex items-center -space-x-1.5">
                <div className="w-6 h-6 rounded-full bg-secondary text-white font-label text-[10px] flex items-center justify-center font-bold ring-2 ring-white">
                  12A
                </div>
                <div className="w-6 h-6 rounded-full bg-primary text-white font-label text-[10px] flex items-center justify-center font-bold ring-2 ring-white">
                  10A
                </div>
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-label text-[10px] flex items-center justify-center font-bold ring-2 ring-white">
                  9B
                </div>
                <span className="font-label text-[11px] text-on-surface-variant pl-2.5 tabular-nums">
                  +{featuredNotice.appliedCount + (sportsRegistered ? 1 : 0)} Applied
                </span>
              </div>

              <button
                type="button"
                onClick={() => setNoticeModalOpen(true)}
                className="bg-surface-container hover:bg-secondary-fixed text-primary px-3.5 py-1.5 rounded-lg font-label text-[12px] font-bold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read Notice</span>
                <MsIcon name="arrow_outward" className="text-[15px]" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Fee Payment Modal */}
      <Modal
        open={feeModalOpen}
        onClose={() => setFeeModalOpen(false)}
        title={feePaid ? 'Term 2 Fee Receipt' : 'Term 2 Fee Payment'}
        subtitle="Academic Session 2024-25 · Class 10-A"
      >
        <div className="space-y-4">
          <div className="bg-surface-container-low rounded-xl p-4 space-y-2 text-[13px]">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Tuition Fee (Oct - Dec)</span>
              <span className="font-semibold text-primary tabular-nums">₹9,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">STEM & Physics Lab Charges</span>
              <span className="font-semibold text-primary tabular-nums">₹2,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Sports & Annual Activity</span>
              <span className="font-semibold text-primary tabular-nums">₹1,500</span>
            </div>
            <div className="border-t border-outline-variant/40 pt-2 flex justify-between font-bold text-[15px] text-primary">
              <span>Total {feePaid ? 'Paid' : 'Payable'}</span>
              <span className="tabular-nums">₹12,500</span>
            </div>
          </div>

          {feePaid ? (
            <div className="bg-emerald-50 text-emerald-900 rounded-xl p-4 flex items-start gap-3">
              <MsIcon name="verified" filled className="text-emerald-600 text-[22px] shrink-0" />
              <div className="text-[13px]">
                <p className="font-bold">Payment Settled · Receipt #DPIS-88241</p>
                <p className="text-emerald-800 mt-0.5">
                  All Q3 & Term 2 dues for Aarav Sharma (Roll No: 24) are cleared.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <p className="text-[12px] font-bold text-primary uppercase tracking-wider font-label">
                  Select Payment Mode
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'upi' as const, label: 'UPI', icon: 'qr_code_2' },
                    { id: 'netbanking' as const, label: 'Netbanking', icon: 'account_balance' },
                    { id: 'card' as const, label: 'Card', icon: 'credit_card' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setPaymentMethod(mode.id)}
                      className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1 transition-colors ${
                        paymentMethod === mode.id
                          ? 'bg-secondary-fixed border-secondary text-secondary font-bold'
                          : 'bg-surface-container-low border-transparent text-on-surface-variant'
                      }`}
                    >
                      <MsIcon name={mode.icon} className="text-[20px]" />
                      <span className="text-[12px]">{mode.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {paymentMethod === 'upi' && (
                <div>
                  <label className="block text-[12px] font-semibold text-on-surface-variant mb-1">
                    Verified Parent UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-[14px] text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onPayFee(paymentMethod.toUpperCase());
                  setFeeModalOpen(false);
                }}
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-[14px] flex items-center justify-center gap-2 transition-colors"
              >
                <MsIcon name="lock" className="text-[18px]" />
                <span>Pay ₹12,500 Securely</span>
              </button>
            </>
          )}
        </div>
      </Modal>

      {/* Attendance Modal */}
      <Modal
        open={attendanceModalOpen}
        onClose={() => setAttendanceModalOpen(false)}
        title="Attendance Log"
        subtitle={`${STUDENT_PROFILE.attendanceDays} attended · CBSE minimum 75%`}
      >
        <div className="space-y-3">
          {ATTENDANCE_SUBJECTS.map((row) => (
            <div
              key={row.subject}
              className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-[14px] font-bold text-primary">{row.subject}</p>
                <p className="text-[12px] text-on-surface-variant tabular-nums">
                  {row.attended} of {row.total} classes attended
                </p>
              </div>
              <span className="text-[14px] font-bold text-emerald-700 tabular-nums">
                {row.pct}
              </span>
            </div>
          ))}
        </div>
      </Modal>

      {/* Results Modal */}
      <Modal
        open={resultsModalOpen}
        onClose={() => setResultsModalOpen(false)}
        title="Term 1 Report Card"
        subtitle={`Overall: ${STUDENT_PROFILE.term1Score} · Rank ${STUDENT_PROFILE.classRank} of ${STUDENT_PROFILE.classSize}`}
      >
        <div className="space-y-2.5">
          {TERM1_RESULTS.map((row) => (
            <div
              key={row.code}
              className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-primary truncate">
                  {row.subject}
                </p>
                <p className="text-[12px] text-on-surface-variant tabular-nums">
                  Theory {row.theory}/80 · Internal {row.internal}/20
                </p>
              </div>
              <div className="text-right shrink-0 tabular-nums">
                <span className="text-[15px] font-extrabold text-primary block">
                  {row.total}/100
                </span>
                <span className="text-[11px] font-bold text-secondary">
                  Grade {row.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Homework Detail / Submission Modal */}
      <Modal
        open={Boolean(activeHomework)}
        onClose={() => setActiveHomework(null)}
        title={activeHomework?.title || 'Assignment'}
        subtitle={
          activeHomework
            ? `${activeHomework.subject} · ${activeHomework.dueLabel}`
            : ''
        }
      >
        {activeHomework && (
          <div className="space-y-4">
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              {activeHomework.description}
            </p>

            <div className="space-y-2">
              <label className="block text-[12px] font-bold text-primary">
                Attachment / Scan File Name
              </label>
              <input
                type="text"
                value={selectedFile}
                onChange={(e) => setSelectedFile(e.target.value)}
                disabled={activeHomework.status === 'submitted'}
                className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-[13px] text-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[12px] font-bold text-primary">
                Step Workings / Submission Note
              </label>
              <textarea
                rows={3}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                disabled={activeHomework.status === 'submitted'}
                placeholder="Write a quick note for your faculty or save draft progress..."
                className="w-full p-3 rounded-xl bg-surface-container-low border border-outline-variant/50 text-[13px] text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            {activeHomework.status === 'submitted' ? (
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-[13px] font-semibold flex items-center gap-2">
                <MsIcon name="check_circle" filled className="text-[18px]" />
                <span>Submitted successfully for faculty grading.</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onSaveDraft(activeHomework.id, draftText);
                    setActiveHomework(null);
                  }}
                  className="flex-1 h-11 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-[13px] transition-colors"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSubmitHomework(activeHomework.id, selectedFile);
                    setActiveHomework(null);
                  }}
                  className="flex-1 h-11 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-[13px] transition-colors"
                >
                  Confirm & Submit
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* All Homework List Modal */}
      <Modal
        open={homeworkModalOpen}
        onClose={() => setHomeworkModalOpen(false)}
        title="All Homework Tasks"
        subtitle={`${pendingCount} pending · Class 10-A`}
      >
        <div className="space-y-3">
          {homeworkList.map((hw) => (
            <div
              key={hw.id}
              className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-secondary">{hw.subject}</p>
                <p className="text-[14px] font-bold text-primary truncate">{hw.title}</p>
                <p className="text-[12px] text-on-surface-variant">{hw.dueLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHomeworkModalOpen(false);
                  openHomeworkSheet(hw);
                }}
                className="px-3.5 py-2 rounded-lg bg-primary text-on-primary text-[12px] font-bold shrink-0"
              >
                {hw.status === 'submitted' ? 'Submitted' : 'Open'}
              </button>
            </div>
          ))}
        </div>
      </Modal>

      {/* Notice Detail Modal */}
      <Modal
        open={noticeModalOpen}
        onClose={() => setNoticeModalOpen(false)}
        title={featuredNotice.title}
        subtitle={`${featuredNotice.author} · ${featuredNotice.dispatch}`}
      >
        <div className="space-y-4">
          <div className="relative h-40 rounded-xl overflow-hidden">
            <ResilientImage
              src={ASSETS.sportsBanner}
              alt="Annual Sports Meet track trials"
              className="w-full h-full object-cover"
              fallbackIcon="emoji_events"
            />
          </div>
          <p className="text-[14px] text-on-surface leading-relaxed">
            {featuredNotice.body}
          </p>
          <div className="p-3 rounded-xl bg-surface-container-low text-[12px] text-on-surface-variant flex items-center gap-2">
            <MsIcon name="location_on" className="text-secondary text-[18px]" />
            <span>{featuredNotice.venue}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              onToggleSportsReg();
              setNoticeModalOpen(false);
            }}
            className={`w-full h-12 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 transition-colors ${
              sportsRegistered
                ? 'bg-emerald-600 text-white'
                : 'bg-secondary text-on-secondary hover:bg-primary'
            }`}
          >
            <MsIcon name={sportsRegistered ? 'check_circle' : 'how_to_reg'} className="text-[18px]" />
            <span>
              {sportsRegistered
                ? 'Registered for Tagore House Trials'
                : 'Register for Athletic Trials'}
            </span>
          </button>
        </div>
      </Modal>

      {/* Notice Archive Modal */}
      <Modal
        open={archiveModalOpen}
        onClose={() => setArchiveModalOpen(false)}
        title="Notice Board Archive"
        subtitle="Official school circulars for 2024-25"
      >
        <div className="space-y-3">
          {NOTICES_ARCHIVE.map((n) => (
            <div key={n.id} className="p-4 rounded-xl bg-surface-container-low space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-label">
                <span className="font-bold text-secondary">{n.dispatch}</span>
                <span className="text-outline">{n.date}</span>
              </div>
              <h4 className="text-[14px] font-bold text-primary">{n.title}</h4>
              <p className="text-[12px] text-on-surface-variant leading-relaxed">
                {n.body}
              </p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Customize Academic Hub Modal */}
      <Modal
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        title="Customize Academic Hub"
        subtitle="Choose which quick-access tiles appear on Home"
      >
        <div className="space-y-2.5">
          {hubItems.map((item) => {
            const active = pinnedHubIds.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.boxClass}`}>
                    <MsIcon name={item.icon} className="text-[18px]" />
                  </div>
                  <span className="text-[14px] font-semibold text-primary">
                    {item.title}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => {
                    if (active && pinnedHubIds.length <= 3) {
                      onShowToast('Keep at least 3 shortcuts pinned in Academic Hub');
                      return;
                    }
                    setPinnedHubIds((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((id) => id !== item.id)
                        : [...prev, item.id]
                    );
                  }}
                  className="w-5 h-5 accent-secondary rounded"
                />
              </label>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}
