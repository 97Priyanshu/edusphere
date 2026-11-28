import React, { useMemo, useState } from 'react';
import { LIBRARY_BOOKS } from '../data/studentData';
import { BorrowedBook, LibraryBook, LibraryCategory } from '../types';
import { MsIcon, ResilientImage } from '../components/Icons';
import { Modal } from '../components/Modal';

interface LibraryViewProps {
  borrowedBooks: BorrowedBook[];
  onDownloadBook: (book: LibraryBook) => void;
  onUpdatePage: (bookId: string, newPage: number) => void;
  readingHours: number;
  onCompleteChapter: () => void;
  onShowToast: (msg: string) => void;
}

const CATEGORIES: { id: LibraryCategory; label: string; icon: string }[] = [
  { id: 'ncert', label: 'NCERT Textbooks', icon: 'school' },
  { id: 'exemplar', label: 'Exemplar Problems', icon: 'psychology' },
  { id: 'sample_papers', label: 'CBSE Sample Papers 2025', icon: 'assignment' },
  { id: 'pyqs', label: 'Previous 10 Year Papers (PYQs)', icon: 'history_edu' },
  { id: 'audiobooks', label: 'Audiobooks & Summaries', icon: 'headphones' },
];

export function LibraryView({
  borrowedBooks,
  onDownloadBook,
  onUpdatePage,
  readingHours,
  onCompleteChapter,
  onShowToast,
}: LibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<LibraryCategory>('ncert');
  const [offlineOnly, setOfflineOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [readerBook, setReaderBook] = useState<LibraryBook | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [oswaalReaderOpen, setOswaalReaderOpen] = useState(false);
  const [rdReaderOpen, setRdReaderOpen] = useState(false);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LIBRARY_BOOKS.filter((book) => {
      const matchesSearch =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.subtitle.toLowerCase().includes(q) ||
        book.tag.toLowerCase().includes(q);
      const matchesCat = q ? true : book.category === activeCategory;
      const matchesOffline = !offlineOnly || book.isOfflineReady;
      return matchesSearch && matchesCat && matchesOffline;
    });
  }, [searchQuery, activeCategory, offlineOnly]);

  const downloadedIds = new Set(borrowedBooks.map((b) => b.id));
  const oswaalBook = borrowedBooks.find((b) => b.id === 'oswaal-qb');
  const oswaalPct =
    oswaalBook && oswaalBook.currentPage && oswaalBook.totalPages
      ? Math.round((oswaalBook.currentPage / oswaalBook.totalPages) * 100)
      : 37;

  return (
    <div className="flex flex-col gap-5">
      {/* Search & Discovery Bar */}
      <div className="relative flex items-center w-full">
        <div className="absolute left-4 flex items-center pointer-events-none text-outline">
          <MsIcon name="search" className="text-[20px]" />
        </div>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search 5,000+ NCERT books, question banks, sample papers, notes..."
          className="w-full h-[52px] pl-11 pr-24 rounded-full bg-surface-container-lowest text-on-surface placeholder:text-outline text-[13px] shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
        />
        <div className="absolute right-2 flex items-center gap-1">
          <button
            type="button"
            aria-label="Voice Search"
            onClick={() => {
              setSearchQuery('Quadratic');
              onShowToast('Filtered library for "Quadratic"');
            }}
            className="w-9 h-9 flex items-center justify-center rounded-full text-secondary hover:bg-surface-container transition-colors"
          >
            <MsIcon name="mic" className="text-[20px]" />
          </button>
          <button
            type="button"
            aria-label="Filters"
            onClick={() => setFilterOpen(true)}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors shadow-sm ${
              offlineOnly
                ? 'bg-secondary text-on-secondary'
                : 'bg-secondary-fixed text-secondary hover:bg-surface-container-high'
            }`}
          >
            <MsIcon name="tune" className="text-[18px]" />
          </button>
        </div>
      </div>

      {/* Top Grid: Reading Habit Tracker + Curated Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Reading Statistics & Milestone Card */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-xl bg-gradient-to-br from-primary via-primary-container to-secondary p-4 text-on-primary shadow-[0_12px_28px_-4px_rgba(15,23,42,0.12)]">
          <div className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                  <MsIcon name="auto_stories" filled className="text-[16px]" />
                </span>
                <span className="font-label text-[11px] text-primary-fixed uppercase tracking-wider font-semibold">
                  Reading Habit Tracker
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-tertiary-fixed font-label text-[11px] font-bold">
                <MsIcon name="emoji_events" filled className="text-[14px]" />
                Top 5% in Class
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center tabular-nums">
              <div className="flex flex-col bg-surface-container-lowest/10 backdrop-blur-md rounded-lg p-2.5">
                <span className="text-[20px] leading-7 font-bold text-on-primary">
                  {readingHours.toFixed(1)}
                  <span className="text-[12px] text-primary-fixed font-normal">h</span>
                </span>
                <span className="font-label text-[10px] font-bold text-primary-fixed-dim">
                  This Month
                </span>
              </div>
              <div className="flex flex-col bg-surface-container-lowest/10 backdrop-blur-md rounded-lg p-2.5">
                <span className="text-[20px] leading-7 font-bold text-on-primary">6</span>
                <span className="font-label text-[10px] font-bold text-primary-fixed-dim">
                  Completed
                </span>
              </div>
              <div className="flex flex-col bg-surface-container-lowest/10 backdrop-blur-md rounded-lg p-2.5">
                <span className="text-[20px] leading-7 font-bold text-tertiary-fixed">
                  12
                  <span className="text-[12px] font-normal">d</span>
                </span>
                <span className="font-label text-[10px] font-bold text-primary-fixed-dim">
                  Daily Streak
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Curated Categories + Borrowed Books Summary on Desktop */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-semibold text-on-surface">
              Curated Categories
            </span>
            <span className="font-label text-[11px] text-secondary font-semibold">
              {offlineOnly ? 'Offline Ready Filter On' : 'Swipe to explore'}
            </span>
          </div>
          <div className="flex overflow-x-auto lg:flex-wrap gap-2 py-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id && !searchQuery.trim();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory(cat.id);
                  }}
                  className={`shrink-0 px-4 py-2 rounded-lg font-label text-[13px] font-semibold flex items-center gap-1.5 transition-all min-h-[40px] whitespace-nowrap ${
                    isActive
                      ? 'bg-secondary text-on-secondary shadow-[0_2px_8px_rgba(0,81,213,0.25)]'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <MsIcon name={cat.icon} filled={isActive} className="text-[16px]" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Shelf + Borrowed/Offline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Featured Shelf */}
        <section className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col min-w-0">
              <h2 className="text-[18px] leading-6 font-semibold text-primary truncate">
                {searchQuery.trim()
                  ? `Search Results (${filteredBooks.length})`
                  : 'Class 10 CBSE Board Essentials'}
              </h2>
              <span className="text-[12px] text-on-surface-variant">
                Recommended based on Term 2 syllabus
              </span>
            </div>
            <span className="font-label text-[11px] font-bold text-secondary whitespace-nowrap shrink-0">
              CBSE 2024-25
            </span>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl p-6 text-center space-y-2 shadow-sm">
              <MsIcon name="search_off" className="text-[32px] text-outline" />
              <p className="text-[14px] font-bold text-primary">
                No matching books found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setOfflineOnly(false);
                }}
                className="px-4 py-2 rounded-lg bg-secondary-fixed text-secondary text-[12px] font-bold"
              >
                Reset Search & Filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredBooks.map((book) => {
                const isSaved = downloadedIds.has(book.id);
                return (
                  <article
                    key={book.id}
                    className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05),0_2px_6px_-1px_rgba(30,27,75,0.03)] flex flex-col gap-3"
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-28 rounded-lg overflow-hidden shrink-0 shadow-md relative bg-surface-container">
                        <ResilientImage
                          src={book.coverImage || ''}
                          alt={`${book.title} textbook cover`}
                          className="w-full h-full object-cover"
                          fallbackIcon="menu_book"
                          fallbackTitle={book.title}
                        />
                        {book.badge && (
                          <span
                            className={`absolute top-1 left-1 font-label text-[8px] px-1.5 py-0.5 rounded font-bold ${
                              book.badgeStyle === 'secondary'
                                ? 'bg-secondary text-on-secondary'
                                : 'bg-primary/90 text-on-primary'
                            }`}
                          >
                            {book.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col justify-between flex-1 min-w-0">
                        <div>
                          <div className="flex items-center gap-2 font-label text-[11px]">
                            <span
                              className={`font-semibold ${
                                book.tagStyle === 'tertiary'
                                  ? 'text-on-tertiary-container'
                                  : 'text-secondary'
                              }`}
                            >
                              {book.tag}
                            </span>
                            <span aria-hidden="true" className="text-outline">·</span>
                            <span className="text-outline tabular-nums">{book.fileSize}</span>
                          </div>
                          <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface pt-1 truncate">
                            {book.title}
                          </h3>
                          <p className="text-[12px] leading-[18px] text-on-surface-variant line-clamp-2">
                            {book.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-1 tabular-nums">
                          <span className="flex items-center text-on-tertiary-container">
                            <MsIcon name="star" filled className="text-[16px]" />
                            <span className="font-label text-[12px] text-on-surface font-bold ml-1">
                              {book.rating}
                            </span>
                          </span>
                          <span className="text-outline text-[12px]" aria-hidden="true">·</span>
                          <span className="font-label text-[11px] text-on-surface-variant font-medium">
                            {book.readersCount}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setReaderBook(book);
                          setActiveChapterIdx(0);
                        }}
                        className="flex-1 h-10 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label text-[13px] font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-sm whitespace-nowrap"
                      >
                        <MsIcon name="menu_book" className="text-[18px]" />
                        <span>Read Now</span>
                      </button>

                      {book.isOfflineReady && (
                        <button
                          type="button"
                          onClick={() => onDownloadBook(book)}
                          className={`h-10 px-4 rounded-lg font-label text-[13px] font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all whitespace-nowrap shrink-0 ${
                            isSaved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-secondary-fixed text-secondary hover:bg-surface-container-high'
                          }`}
                        >
                          <MsIcon
                            name={isSaved ? 'download_done' : 'download'}
                            className="text-[18px]"
                          />
                          <span>{isSaved ? 'Offline' : 'Download'}</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* My Borrowed & Offline Books Section */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[18px] leading-6 font-semibold text-primary truncate">
              My Borrowed & Offline Books
            </h2>
            <span className="font-label text-[12px] text-secondary font-semibold whitespace-nowrap tabular-nums">
              {borrowedBooks.length} Available
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {borrowedBooks.map((item) => {
              if (item.id === 'oswaal-qb') {
                return (
                  <div
                    key={item.id}
                    className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex gap-3 min-w-0">
                        <div className="w-12 h-16 rounded-md bg-secondary-fixed flex items-center justify-center text-secondary shrink-0 shadow-sm">
                          <MsIcon name="menu_book" className="text-[28px]" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2 font-label text-[11px]">
                            <span className="text-secondary font-semibold">
                              {item.loanType}
                            </span>
                            <span aria-hidden="true" className="text-outline-variant">·</span>
                            <span className="text-on-surface-variant">{item.metaRight}</span>
                          </div>
                          <h3 className="text-[15px] font-semibold text-on-surface pt-0.5 truncate">
                            {item.title}
                          </h3>
                          <span className="text-[12px] text-on-surface-variant">
                            {item.edition}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label="Open question bank"
                        onClick={() => setOswaalReaderOpen(true)}
                        className="text-outline hover:text-on-surface p-1"
                      >
                        <MsIcon name="more_vert" className="text-[20px]" />
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <div className="flex justify-between items-center font-label text-[11px] tabular-nums">
                        <span className="text-on-surface-variant font-medium">
                          Continue Reading (Page {item.currentPage}/{item.totalPages})
                        </span>
                        <span className="text-secondary font-bold">{oswaalPct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                        <div
                          className="h-full bg-secondary rounded-full transition-all duration-500"
                          style={{ width: `${oswaalPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setOswaalReaderOpen(true)}
                        className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary-container text-on-secondary font-label text-[12px] font-bold flex items-center gap-1 shadow-sm active:scale-95 transition-all whitespace-nowrap"
                      >
                        <MsIcon name="play_arrow" className="text-[16px]" />
                        <span>Resume Page {item.currentPage}</span>
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-16 rounded-md bg-surface-container flex items-center justify-center text-primary shrink-0 shadow-sm relative">
                      <MsIcon name={item.icon} className="text-[26px]" />
                      <span className="absolute bottom-0 right-0 w-4 h-4 bg-primary text-on-primary rounded-full flex items-center justify-center">
                        <MsIcon name="offline_pin" className="text-[10px]" />
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1.5 font-label text-[10px]">
                        <span className="text-primary font-bold inline-flex items-center gap-0.5">
                          <MsIcon name="download_done" className="text-[12px]" />
                          {item.loanType}
                        </span>
                        <span aria-hidden="true" className="text-outline">·</span>
                        <span className="text-outline tabular-nums">{item.metaRight}</span>
                      </div>
                      <h3 className="text-[15px] font-semibold text-on-surface pt-0.5 truncate">
                        {item.title}
                      </h3>
                      <span className="text-[12px] text-on-surface-variant truncate">
                        {item.edition}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const matched = LIBRARY_BOOKS.find((b) => b.id === item.id);
                      if (matched) {
                        setReaderBook(matched);
                        setActiveChapterIdx(0);
                      } else {
                        setRdReaderOpen(true);
                      }
                    }}
                    className="h-9 px-3.5 rounded-lg bg-surface-container text-secondary font-label text-[12px] font-bold flex items-center gap-1 hover:bg-surface-container-high transition-colors shrink-0 whitespace-nowrap"
                  >
                    <MsIcon name="folder_open" className="text-[16px]" />
                    <span>Open</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Filter Modal */}
      <Modal
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Library Filters"
        subtitle="Refine your CBSE Class 10 catalog"
      >
        <div className="space-y-4">
          <label className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low cursor-pointer">
            <div>
              <p className="text-[14px] font-bold text-primary">Offline Downloadable Only</p>
              <p className="text-[12px] text-on-surface-variant">
                Show books with offline PDF packages available
              </p>
            </div>
            <input
              type="checkbox"
              checked={offlineOnly}
              onChange={(e) => setOfflineOnly(e.target.checked)}
              className="w-5 h-5 accent-secondary rounded"
            />
          </label>
          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="w-full h-11 rounded-xl bg-primary text-on-primary font-bold text-[14px]"
          >
            Apply Filters
          </button>
        </div>
      </Modal>

      {/* Interactive Textbook Reader Modal */}
      <Modal
        open={Boolean(readerBook)}
        onClose={() => setReaderBook(null)}
        title={readerBook?.title || ''}
        subtitle={readerBook?.edition}
        maxWidthClass="max-w-xl"
      >
        {readerBook && (
          <div className="space-y-4">
            {readerBook.chapters.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {readerBook.chapters.map((ch, idx) => (
                  <button
                    key={ch.title}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap transition-colors ${
                      activeChapterIdx === idx
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    Chapter {idx + 1}
                  </button>
                ))}
              </div>
            )}

            {readerBook.chapters[activeChapterIdx] && (
              <div className="space-y-3">
                <h4 className="text-[16px] font-bold text-primary">
                  {readerBook.chapters[activeChapterIdx].title}
                </h4>
                <p className="text-[14px] leading-relaxed text-on-surface">
                  {readerBook.chapters[activeChapterIdx].summary}
                </p>
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30">
                  <span className="font-label text-[10px] font-bold text-secondary uppercase block mb-1">
                    Key Formula / Concept
                  </span>
                  <p className="font-mono text-[13px] font-semibold text-primary">
                    {readerBook.chapters[activeChapterIdx].keyFormula}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-tertiary-fixed/40">
                  <span className="font-label text-[10px] font-bold text-on-tertiary-container uppercase block mb-1">
                    Practice Checkpoint
                  </span>
                  <p className="text-[13px] text-on-tertiary-fixed">
                    {readerBook.chapters[activeChapterIdx].practicePrompt}
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onCompleteChapter();
                setReaderBook(null);
              }}
              className="w-full h-11 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-[13px] flex items-center justify-center gap-2"
            >
              <MsIcon name="task_alt" className="text-[18px]" />
              <span>Mark Chapter Studied (+0.5h)</span>
            </button>
          </div>
        )}
      </Modal>

      {/* Oswaal Question Bank Resume Reader */}
      <Modal
        open={oswaalReaderOpen}
        onClose={() => setOswaalReaderOpen(false)}
        title="Oswaal CBSE Class 10 Question Bank"
        subtitle={`Page ${oswaalBook?.currentPage || 142} of ${oswaalBook?.totalPages || 380}`}
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
            <span className="font-label text-[11px] font-bold text-secondary uppercase">
              Sample Board Question · 3 Marks
            </span>
            <p className="text-[14px] font-semibold text-primary">
              Solve for x using the Quadratic Formula: 9x² - 9(a + b)x + (2a² + 5ab + 2b²) = 0
            </p>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Discriminant D = 81(a+b)² - 36(2a²+5ab+2b²) = 9(a-b)². Hence x = (2a+b)/3 or x = (a+2b)/3.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = Math.min(380, (oswaalBook?.currentPage || 142) + 8);
                onUpdatePage('oswaal-qb', next);
                setOswaalReaderOpen(false);
              }}
              className="flex-1 h-11 rounded-xl bg-secondary text-on-secondary font-bold text-[13px]"
            >
              Advance to Page {Math.min(380, (oswaalBook?.currentPage || 142) + 8)}
            </button>
          </div>
        </div>
      </Modal>

      {/* RD Sharma Solutions Viewer */}
      <Modal
        open={rdReaderOpen}
        onClose={() => setRdReaderOpen(false)}
        title="RD Sharma Math Solutions Ch 4"
        subtitle="Offline Ready PDF · 18.2 MB"
      >
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
            <h4 className="text-[14px] font-bold text-primary">
              Exercise 4.3 — Word Problems on Time & Distance
            </h4>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Let the speed of the train be x km/h. Time taken for 360 km = 360/x hours. At (x + 5) km/h, 360/x - 360/(x + 5) = 1 ⇒ x² + 5x - 1800 = 0 ⇒ x = 40 km/h.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRdReaderOpen(false)}
            className="w-full h-11 rounded-xl bg-primary text-on-primary font-bold text-[13px]"
          >
            Close Offline Viewer
          </button>
        </div>
      </Modal>
    </div>
  );
}
