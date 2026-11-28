export type TabId = 'home' | 'classes' | 'library' | 'schedule' | 'profile';

export type SubjectCategory = 'all' | 'sciences' | 'languages' | 'social';

export type LibraryCategory =
  | 'ncert'
  | 'exemplar'
  | 'sample_papers'
  | 'pyqs'
  | 'audiobooks';

export interface FacultyMember {
  name: string;
  initials: string;
  credentials: string;
  accentBg: string;
  accentText: string;
}

export interface SubjectResource {
  id: string;
  title: string;
  type: 'PDF' | 'Lab Manual' | 'Video' | 'Notes' | 'Summary';
  sizeOrDuration: string;
  chapter: string;
}

export interface SubjectCourse {
  id: string;
  name: string;
  code: string;
  subtitle: string;
  category: Exclude<SubjectCategory, 'all'>;
  icon: string;
  stripGradient: string;
  iconColorClass: string;
  accentColorClass: string;
  progressBarClass: string;
  faculty: FacultyMember[];
  facultySubtitle: string;
  isTeam: boolean;
  currentChapter: string;
  chapterIcon: string;
  progress: number;
  nextClass: string;
  nextClassIcon: string;
  primaryQuickActionLabel?: string;
  actionButtons?: {
    label: string;
    icon: string;
    variant: 'neutral' | 'primary' | 'tint' | 'secondaryFixed';
    actionType: 'pdfs' | 'live' | 'doubt' | 'video' | 'notes';
  }[];
  syllabus: { unit: string; status: 'Completed' | 'In Progress' | 'Upcoming'; weightage: string }[];
  resources: SubjectResource[];
}

export interface HomeworkItem {
  id: string;
  subject: string;
  subjectBadgeClass: string;
  dueLabel: string;
  isUrgent: boolean;
  title: string;
  description: string;
  hint: string;
  hintIcon: string;
  status: 'pending' | 'draft' | 'submitted';
  draftNote?: string;
  attachedFileName?: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  subtitle: string;
  edition: string;
  category: LibraryCategory;
  tag: string;
  tagStyle: 'secondary' | 'tertiary';
  badge?: string;
  badgeStyle?: 'primary' | 'secondary';
  fileSize: string;
  rating: string;
  readersCount: string;
  coverImage?: string;
  isOfflineReady: boolean;
  isInteractive: boolean;
  chapters: {
    title: string;
    summary: string;
    keyFormula: string;
    practicePrompt: string;
  }[];
}

export interface BorrowedBook {
  id: string;
  title: string;
  edition: string;
  loanType: 'Digital Loan' | 'Downloaded';
  metaRight: string;
  currentPage?: number;
  totalPages?: number;
  fileSize?: string;
  isOffline: boolean;
  icon: string;
}

export interface SchedulePeriod {
  id: string;
  type: 'assembly' | 'period' | 'break';
  timeRange: string;
  durationOrStatus: string;
  statusVariant?: 'live' | 'upcoming' | 'completed' | 'neutral' | 'club';
  title: string;
  subtitle?: string;
  instructor?: string;
  room?: string;
  roomIcon?: string;
  icon: string;
  note?: string;
  topicNote?: string;
  homeworkNote?: string;
  currentChapterTitle?: string;
  linkedBookId?: string;
  emoji?: string;
}

export interface DaySchedule {
  id: string;
  shortDay: string;
  dateNum: string;
  fullDay: string;
  dayOrder: number;
  isToday?: boolean;
  hasDot?: boolean;
  summaryTag: string;
  hoursSpan: string;
  periods: SchedulePeriod[];
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  category: 'class' | 'fee' | 'exam' | 'notice';
  read: boolean;
  targetTab?: TabId;
}

export interface FlashcardItem {
  id: string;
  subject: string;
  question: string;
  answer: string;
  formula?: string;
}
