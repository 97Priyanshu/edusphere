import React, { useState } from 'react';
import { ASSETS, STUDENT_PROFILE } from '../data/studentData';
import { NotificationItem, TabId } from '../types';
import { EduSphereLogo, MsIcon, ResilientImage } from './Icons';
import { Modal } from './Modal';

interface AppShellProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
  toastMessage: string | null;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: TabId; label: string; subtitle: string; icon: string }[] = [
  { id: 'home', label: 'Home', subtitle: 'Home', icon: 'home' },
  { id: 'classes', label: 'Classes', subtitle: 'Classes', icon: 'menu_book' },
  { id: 'library', label: 'Library', subtitle: 'Library', icon: 'local_library' },
  { id: 'schedule', label: 'Schedule', subtitle: 'Schedule', icon: 'calendar_month' },
  { id: 'profile', label: 'Profile', subtitle: 'Profile', icon: 'account_circle' },
];

export function AppShell({
  activeTab,
  onTabChange,
  notifications,
  onMarkAllRead,
  onMarkRead,
  toastMessage,
  children,
}: AppShellProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const currentNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(19,27,46,0.04)] pt-safe border-b border-outline-variant/20">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand */}
          <button
            type="button"
            onClick={() => onTabChange('home')}
            className="flex items-center gap-2.5 min-w-0 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
          >
            <EduSphereLogo className="w-8 h-8 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[18px] leading-tight font-bold tracking-tight text-primary whitespace-nowrap">
                EduSphere
              </span>
              <span className="md:hidden font-label text-[10px] leading-3 text-secondary font-bold uppercase tracking-wider whitespace-nowrap">
                {currentNav.subtitle}
              </span>
            </div>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-secondary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <MsIcon
                    name={item.icon}
                    filled={isActive}
                    className="text-[18px]"
                  />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-secondary" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions (Notifications & Profile Avatar) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label={`Notifications (${unreadCount} unread)`}
              className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-secondary hover:bg-surface-container-high transition-colors"
            >
              <MsIcon name="notifications" className="text-[22px]" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 min-w-[16px] h-4 px-1 rounded-full bg-error text-on-error text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('profile')}
              aria-label="Open Student Profile"
              className={`w-10 h-10 rounded-full p-0.5 transition-all ${
                activeTab === 'profile'
                  ? 'ring-2 ring-secondary'
                  : 'hover:ring-2 hover:ring-secondary-fixed-dim'
              }`}
            >
              <ResilientImage
                src={ASSETS.aaravAvatar}
                alt={STUDENT_PROFILE.name}
                className="w-full h-full rounded-full object-cover shadow-[0_2px_6px_rgba(0,81,213,0.15)]"
                fallbackIcon="person"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full pb-24 md:pb-12 pt-4 md:pt-6">
        <div className="max-w-6xl mx-auto px-4 md:px-8">{children}</div>
      </main>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-primary text-on-primary shadow-xl flex items-center gap-2 text-[13px] font-semibold max-w-[90vw]"
        >
          <MsIcon name="check_circle" filled className="text-[18px] text-tertiary-fixed-dim shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile tab bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface/92 backdrop-blur-xl shadow-[0_-4px_20px_rgba(15,23,42,0.06)] border-t border-outline-variant/20"
      >
        <div className="flex justify-around items-center h-16 px-1">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] transition-colors ${
                  isActive
                    ? 'text-secondary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <div
                  className={`flex items-center justify-center w-11 h-7 rounded-full transition-colors ${
                    isActive ? 'bg-secondary-fixed text-secondary' : ''
                  }`}
                >
                  <MsIcon name={item.icon} filled={isActive} className="text-[20px]" />
                </div>
                <span className="font-label text-[10px] leading-[14px] font-bold whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Notifications Drawer Modal */}
      <Modal
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        title="School Notifications"
        subtitle={`${unreadCount} unread updates for Class 10-A`}
      >
        <div className="flex flex-col gap-3">
          {unreadCount > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onMarkAllRead}
                className="text-[12px] font-semibold text-secondary hover:underline"
              >
                Mark all as read
              </button>
            </div>
          )}

          {notifications.map((notif) => (
            <button
              key={notif.id}
              type="button"
              onClick={() => {
                onMarkRead(notif.id);
                if (notif.targetTab) {
                  onTabChange(notif.targetTab);
                  setNotifOpen(false);
                }
              }}
              className={`w-full text-left p-3.5 rounded-xl transition-colors flex items-start gap-3 ${
                notif.read
                  ? 'bg-surface-container-low/70 text-on-surface-variant'
                  : 'bg-surface-container text-on-surface'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  notif.category === 'fee'
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                    : notif.category === 'exam'
                    ? 'bg-indigo-100 text-primary'
                    : 'bg-secondary-fixed text-secondary'
                }`}
              >
                <MsIcon
                  name={
                    notif.category === 'fee'
                      ? 'account_balance_wallet'
                      : notif.category === 'exam'
                      ? 'campaign'
                      : 'school'
                  }
                  className="text-[18px]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-primary truncate">
                    {notif.title}
                  </span>
                  <span className="text-[11px] text-outline shrink-0 tabular-nums">
                    {notif.time}
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-0.5 leading-snug">
                  {notif.body}
                </p>
              </div>
              {!notif.read && (
                <span className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5" />
              )}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}
