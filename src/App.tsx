import React, { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { EduSphereLogo, MsIcon, ResilientImage } from './components/Icons';
import {
  ASSETS,
  INITIAL_BORROWED_BOOKS,
  INITIAL_HOMEWORK,
  INITIAL_NOTIFICATIONS,
  STUDENT_PROFILE,
} from './data/studentData';
import { BorrowedBook, HomeworkItem, LibraryBook, NotificationItem, TabId } from './types';
import { ClassesView } from './views/ClassesView';
import { HomeView } from './views/HomeView';
import { LibraryView } from './views/LibraryView';
import { ProfileView } from './views/ProfileView';
import { ScheduleView } from './views/ScheduleView';

interface PersistedState {
  activeTab: TabId;
  homeworkList: HomeworkItem[];
  feePaid: boolean;
  sportsRegistered: boolean;
  rsvpActive: boolean;
  borrowedBooks: BorrowedBook[];
  readingHours: number;
  alertsEnabled: boolean;
  circularSaved: boolean;
  biometricsEnabled: boolean;
  notifications: NotificationItem[];
}

const STORAGE_KEY = 'edusphere_student_portal_v1';

const DEFAULT_STATE: PersistedState = {
  activeTab: 'home',
  homeworkList: INITIAL_HOMEWORK,
  feePaid: false,
  sportsRegistered: false,
  rsvpActive: false,
  borrowedBooks: INITIAL_BORROWED_BOOKS,
  readingHours: 14.5,
  alertsEnabled: true,
  circularSaved: false,
  biometricsEnabled: true,
  notifications: INITIAL_NOTIFICATIONS,
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadState);
  const [signedOut, setSignedOut] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleTabChange = (tab: TabId) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitHomework = (id: string, fileName: string) => {
    setState((prev) => ({
      ...prev,
      homeworkList: prev.homeworkList.map((hw) =>
        hw.id === id ? { ...hw, status: 'submitted', attachedFileName: fileName } : hw
      ),
    }));
    showToast(`Submitted ${fileName}`);
  };

  const handleSaveDraft = (id: string, note: string) => {
    setState((prev) => ({
      ...prev,
      homeworkList: prev.homeworkList.map((hw) =>
        hw.id === id ? { ...hw, status: 'draft', draftNote: note } : hw
      ),
    }));
    showToast('Assignment draft saved');
  };

  const handlePayFee = (method: string) => {
    setState((prev) => ({ ...prev, feePaid: true }));
    showToast(`Term 2 Fee ₹12,500 paid via ${method}`);
  };

  const handleToggleSportsReg = () => {
    setState((prev) => {
      const next = !prev.sportsRegistered;
      showToast(
        next
          ? 'Registered for Annual Sports Meet Trials'
          : 'Sports trial registration withdrawn'
      );
      return { ...prev, sportsRegistered: next };
    });
  };

  const handleToggleRsvp = () => {
    setState((prev) => {
      const next = !prev.rsvpActive;
      showToast(
        next
          ? 'RSVP confirmed for Today 4:30 PM Math Doubt Session'
          : 'RSVP removed'
      );
      return { ...prev, rsvpActive: next };
    });
  };

  const handleDownloadBook = (book: LibraryBook) => {
    setState((prev) => {
      if (prev.borrowedBooks.some((b) => b.id === book.id)) {
        showToast(`${book.title} is already available offline`);
        return prev;
      }
      const added: BorrowedBook = {
        id: book.id,
        title: book.title,
        edition: `${book.edition} · Offline Ready`,
        loanType: 'Downloaded',
        metaRight: book.fileSize,
        fileSize: book.fileSize,
        isOffline: true,
        icon: 'picture_as_pdf',
      };
      showToast(`Downloaded ${book.title} for offline reading`);
      return { ...prev, borrowedBooks: [...prev.borrowedBooks, added] };
    });
  };

  const handleUpdatePage = (bookId: string, newPage: number) => {
    setState((prev) => ({
      ...prev,
      borrowedBooks: prev.borrowedBooks.map((b) =>
        b.id === bookId ? { ...b, currentPage: newPage } : b
      ),
    }));
    showToast(`Bookmark updated to Page ${newPage}`);
  };

  const handleCompleteChapter = () => {
    setState((prev) => ({
      ...prev,
      readingHours: Number((prev.readingHours + 0.5).toFixed(1)),
    }));
    showToast('Chapter marked studied · +0.5h logged');
  };

  if (signedOut) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-6 shadow-xl text-center space-y-5">
          <div className="flex flex-col items-center gap-3">
            <EduSphereLogo className="w-12 h-12" />
            <div>
              <h1 className="text-[22px] font-bold text-primary">EduSphere</h1>
              <p className="text-[13px] text-on-surface-variant">
                Delhi Public International School, RK Puram
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low flex items-center gap-3 text-left">
            <ResilientImage
              src={ASSETS.aaravAvatar}
              alt={STUDENT_PROFILE.name}
              className="w-12 h-12 rounded-full object-cover shrink-0"
              fallbackIcon="person"
            />
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-primary truncate">
                {STUDENT_PROFILE.name}
              </p>
              <p className="text-[12px] text-on-surface-variant truncate">
                {STUDENT_PROFILE.classSection} · Roll No: {STUDENT_PROFILE.rollNo}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSignedOut(false);
              showToast(`Welcome back, ${STUDENT_PROFILE.firstName}`);
            }}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-[14px] flex items-center justify-center gap-2 transition-colors"
          >
            <MsIcon
              name={state.biometricsEnabled ? 'fingerprint' : 'login'}
              className="text-[20px]"
            />
            <span>
              {state.biometricsEnabled
                ? 'Unlock with Biometrics'
                : 'Sign Back In'}
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <AppShell
      activeTab={state.activeTab}
      onTabChange={handleTabChange}
      notifications={state.notifications}
      onMarkAllRead={() =>
        setState((prev) => ({
          ...prev,
          notifications: prev.notifications.map((n) => ({ ...n, read: true })),
        }))
      }
      onMarkRead={(id) =>
        setState((prev) => ({
          ...prev,
          notifications: prev.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }))
      }
      toastMessage={toastMessage}
    >
      {state.activeTab === 'home' && (
        <HomeView
          onNavigate={handleTabChange}
          homeworkList={state.homeworkList}
          onSubmitHomework={handleSubmitHomework}
          onSaveDraft={handleSaveDraft}
          feePaid={state.feePaid}
          onPayFee={handlePayFee}
          sportsRegistered={state.sportsRegistered}
          onToggleSportsReg={handleToggleSportsReg}
          onShowToast={showToast}
        />
      )}

      {state.activeTab === 'classes' && (
        <ClassesView
          rsvpActive={state.rsvpActive}
          onToggleRsvp={handleToggleRsvp}
          onShowToast={showToast}
        />
      )}

      {state.activeTab === 'library' && (
        <LibraryView
          borrowedBooks={state.borrowedBooks}
          onDownloadBook={handleDownloadBook}
          onUpdatePage={handleUpdatePage}
          readingHours={state.readingHours}
          onCompleteChapter={handleCompleteChapter}
          onShowToast={showToast}
        />
      )}

      {state.activeTab === 'schedule' && (
        <ScheduleView
          alertsEnabled={state.alertsEnabled}
          onToggleAlerts={() =>
            setState((prev) => {
              const next = !prev.alertsEnabled;
              showToast(
                next ? 'Timetable alerts enabled' : 'Timetable alerts paused'
              );
              return { ...prev, alertsEnabled: next };
            })
          }
          circularSaved={state.circularSaved}
          onToggleCircularSaved={() =>
            setState((prev) => {
              const next = !prev.circularSaved;
              showToast(next ? 'Exam circular saved' : 'Exam circular removed');
              return { ...prev, circularSaved: next };
            })
          }
          onOpenLibraryBook={() => {
            handleTabChange('library');
            showToast('Opened NCERT Mathematics in Digital Library');
          }}
          onShowToast={showToast}
        />
      )}

      {state.activeTab === 'profile' && (
        <ProfileView
          feePaid={state.feePaid}
          biometricsEnabled={state.biometricsEnabled}
          onToggleBiometrics={() =>
            setState((prev) => ({
              ...prev,
              biometricsEnabled: !prev.biometricsEnabled,
            }))
          }
          onSignOut={() => setSignedOut(true)}
          onShowToast={showToast}
        />
      )}
    </AppShell>
  );
}
