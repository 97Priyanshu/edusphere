import React, { useState } from 'react';
import { ASSETS, BUS_STOPS, STUDENT_PROFILE } from '../data/studentData';
import { MsIcon, ResilientImage } from '../components/Icons';
import { Modal } from '../components/Modal';

interface ProfileViewProps {
  feePaid: boolean;
  biometricsEnabled: boolean;
  onToggleBiometrics: () => void;
  onSignOut: () => void;
  onShowToast: (msg: string) => void;
}

export function ProfileView({
  feePaid,
  biometricsEnabled,
  onToggleBiometrics,
  onSignOut,
  onShowToast,
}: ProfileViewProps) {
  const [rfidOpen, setRfidOpen] = useState(false);
  const [busModalOpen, setBusModalOpen] = useState(false);
  const [medicalModalOpen, setMedicalModalOpen] = useState(false);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);
  const [receiptsModalOpen, setReceiptsModalOpen] = useState(false);
  const [signOutConfirmOpen, setSignOutConfirmOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
      {/* Left Column: Profile Executive Header + Academic Snapshot */}
      <div className="lg:col-span-6 flex flex-col gap-4">
        {/* Profile Executive Header Card */}
        <section className="relative bg-surface-container-lowest rounded-xl p-4 md:p-5 shadow-sm overflow-hidden flex flex-col gap-4">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-secondary-fixed/30 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start gap-4 relative z-10">
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-surface-container-high shadow-md">
                <ResilientImage
                  src={ASSETS.aaravAvatar}
                  alt="Aarav Sharma student portrait"
                  className="w-full h-full object-cover"
                  fallbackIcon="person"
                />
              </div>
              <span className="absolute bottom-0 right-0 bg-secondary text-on-secondary text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm tabular-nums">
                #{STUDENT_PROFILE.rollNo}
              </span>
            </div>

            <div className="flex flex-col min-w-0 flex-1 justify-center">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-[20px] leading-7 font-bold text-primary tracking-tight truncate">
                  {STUDENT_PROFILE.name}
                </h1>
                <span className="inline-flex items-center gap-1 text-secondary text-[11px] font-semibold">
                  <MsIcon name="verified" filled className="text-[14px]" />
                  <span>Active</span>
                </span>
              </div>
              <p className="font-label text-[11px] text-on-surface-variant font-medium mt-0.5 truncate tabular-nums">
                Roll No: {STUDENT_PROFILE.rollNo} · {STUDENT_PROFILE.admissionId}
              </p>
              <p className="text-[12px] text-on-surface-variant mt-1 leading-snug line-clamp-1">
                {STUDENT_PROFILE.school}
              </p>
            </div>
          </div>

          {/* Curriculum Meta Strip */}
          <div className="flex items-center gap-2 flex-wrap text-[12px] font-label font-semibold">
            <span className="bg-surface-container-low text-primary px-2.5 py-1 rounded-lg flex items-center gap-1">
              <MsIcon name="school" className="text-[15px] text-secondary" />
              Class 10 - Sec A
            </span>
            <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-2.5 py-1 rounded-lg flex items-center gap-1">
              <MsIcon name="flag" className="text-[15px] text-secondary" />
              {STUDENT_PROFILE.house}
            </span>
            <span className="bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-1 rounded-lg flex items-center gap-1">
              <MsIcon
                name="military_tech"
                filled
                className="text-[15px] text-on-tertiary-container"
              />
              {STUDENT_PROFILE.roleBadge}
            </span>
          </div>

          {/* Quick RFID Card Trigger */}
          <button
            type="button"
            onClick={() => setRfidOpen(true)}
            className="w-full bg-surface-container-low hover:bg-surface-container active:scale-[0.99] transition-all rounded-xl p-3 flex items-center justify-between group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-container-lowest text-secondary flex items-center justify-center shadow-sm shrink-0">
                <MsIcon name="qr_code_scanner" className="text-[20px]" />
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="font-label text-[13px] text-primary font-semibold truncate">
                  Digital RFID Student Card
                </span>
                <span className="text-[12px] text-on-surface-variant truncate">
                  Tap to present NFC & QR pass
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-secondary font-label text-[12px] font-semibold pr-1 shrink-0">
              <span>View</span>
              <MsIcon
                name="chevron_right"
                className="text-[18px] group-hover:translate-x-0.5 transition-transform"
              />
            </div>
          </button>
        </section>

        {/* Academic Performance Snapshot */}
        <section className="bg-surface-container-lowest rounded-xl p-4 md:p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <MsIcon name="insights" className="text-[18px]" />
              </div>
              <h2 className="text-[16px] font-bold text-primary">
                Academic Snapshot
              </h2>
            </div>
            <span className="font-label text-[11px] text-secondary font-bold">
              CBSE Board
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-surface-container-low rounded-xl p-3 flex flex-col justify-between">
              <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                Term 1
              </span>
              <div className="my-1.5">
                <span className="text-[20px] leading-7 text-primary font-extrabold tabular-nums">
                  {STUDENT_PROFILE.term1Score}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-secondary">
                Grade A1 (Top 2%)
              </span>
            </div>

            <div className="bg-surface-container-low rounded-xl p-3 flex flex-col justify-between">
              <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                Attendance
              </span>
              <div className="my-1.5">
                <span className="text-[20px] leading-7 text-primary font-extrabold tabular-nums">
                  {STUDENT_PROFILE.attendancePct}%
                </span>
              </div>
              <span className="text-[11px] font-semibold text-secondary tabular-nums">
                {STUDENT_PROFILE.attendanceDays}
              </span>
            </div>

            <div className="bg-surface-container-low rounded-xl p-3 flex flex-col justify-between">
              <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                Conduct
              </span>
              <div className="my-1.5">
                <span className="text-[20px] leading-7 text-primary font-extrabold">
                  {STUDENT_PROFILE.conductGrade}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-secondary">
                Exemplary
              </span>
            </div>
          </div>

          {/* Mandatory CBSE Threshold Track */}
          <div className="bg-surface-container-low/70 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px] gap-2">
              <span className="text-on-surface-variant font-medium">
                Mandatory CBSE Threshold (75%)
              </span>
              <span className="text-primary font-semibold tabular-nums shrink-0">
                +19.2% Margin
              </span>
            </div>
            <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden flex">
              <div
                className="bg-secondary h-full rounded-full transition-all duration-700"
                style={{ width: `${STUDENT_PROFILE.attendancePct}%` }}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Transport + Guardian Info + Preferences */}
      <div className="lg:col-span-6 flex flex-col gap-4">
        {/* Real-Time Bus & Route Tracking */}
        <section className="bg-surface-container-lowest rounded-xl p-4 md:p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center shrink-0">
                <MsIcon name="directions_bus" className="text-[18px]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[16px] font-bold text-primary truncate">
                  Transport & Bus Track
                </h2>
                <p className="font-label text-[11px] text-on-surface-variant truncate">
                  {STUDENT_PROFILE.busRoute}
                </p>
              </div>
            </div>
            <span className="font-label text-[10px] text-secondary font-bold uppercase whitespace-nowrap shrink-0">
              GPS Active
            </span>
          </div>

          {/* Driver Micro-Card */}
          <div className="flex items-center justify-between bg-surface-container-low rounded-xl p-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-semibold font-label text-[12px] shrink-0">
                {STUDENT_PROFILE.driverInitials}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-[13px] text-primary font-semibold truncate">
                  {STUDENT_PROFILE.driverName}
                </span>
                <span className="text-[12px] text-on-surface-variant truncate">
                  School Bus Captain
                </span>
              </div>
            </div>
            <a
              aria-label="Call bus driver"
              href={`tel:${STUDENT_PROFILE.driverPhone}`}
              onClick={() => onShowToast(`Calling ${STUDENT_PROFILE.driverName}...`)}
              className="w-10 h-10 rounded-full bg-surface-container-lowest hover:bg-surface-container text-secondary flex items-center justify-center shadow-sm active:scale-95 transition-transform shrink-0"
            >
              <MsIcon name="call" className="text-[19px]" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setBusModalOpen(true)}
            className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary font-label text-[13px] font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
          >
            <MsIcon name="near_me" className="text-[20px]" />
            <span>Track School Bus Live</span>
          </button>
        </section>

        {/* Personal & Guardian Profile Directory */}
        <section className="bg-surface-container-lowest rounded-xl p-4 md:p-5 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
              <MsIcon name="family_restroom" className="text-[18px]" />
            </div>
            <h2 className="text-[16px] font-bold text-primary">
              Personal & Guardian Info
            </h2>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-highest text-secondary flex items-center justify-center shrink-0">
                  <MsIcon name="person" className="text-[19px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[13px] text-primary font-semibold truncate">
                    {STUDENT_PROFILE.father.name}
                  </span>
                  <span className="text-[12px] text-on-surface-variant truncate">
                    {STUDENT_PROFILE.father.role}
                  </span>
                </div>
              </div>
              <a
                aria-label="Call Father"
                href={`tel:${STUDENT_PROFILE.father.phone}`}
                onClick={() => onShowToast(`Dialing ${STUDENT_PROFILE.father.name}...`)}
                className="w-9 h-9 rounded-full bg-surface-container-lowest text-secondary flex items-center justify-center shadow-sm shrink-0"
              >
                <MsIcon name="call" className="text-[17px]" />
              </a>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-highest text-secondary flex items-center justify-center shrink-0">
                  <MsIcon name="person_3" className="text-[19px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[13px] text-primary font-semibold truncate">
                    {STUDENT_PROFILE.mother.name}
                  </span>
                  <span className="text-[12px] text-on-surface-variant truncate">
                    {STUDENT_PROFILE.mother.role}
                  </span>
                </div>
              </div>
              <a
                aria-label="Call Mother"
                href={`tel:${STUDENT_PROFILE.mother.phone}`}
                onClick={() => onShowToast(`Dialing ${STUDENT_PROFILE.mother.name}...`)}
                className="w-9 h-9 rounded-full bg-surface-container-lowest text-secondary flex items-center justify-center shadow-sm shrink-0"
              >
                <MsIcon name="call" className="text-[17px]" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <div className="bg-surface-container-low p-3 rounded-xl flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-error flex items-center justify-center shrink-0">
                  <MsIcon name="bloodtype" className="text-[18px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase">
                    Blood Group
                  </span>
                  <span className="font-label text-[13px] text-primary font-bold truncate">
                    {STUDENT_PROFILE.bloodGroup}
                  </span>
                </div>
              </div>

              <div className="bg-surface-container-low p-3 rounded-xl flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center shrink-0">
                  <MsIcon name="home_pin" className="text-[18px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase">
                    Zone
                  </span>
                  <span className="font-label text-[13px] text-primary font-bold truncate">
                    {STUDENT_PROFILE.zone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Preferences & Records */}
        <section className="bg-surface-container-lowest rounded-xl p-4 md:p-5 shadow-sm flex flex-col gap-2">
          <h2 className="text-[16px] font-bold text-primary mb-1">
            Preferences & Records
          </h2>

          <button
            type="button"
            onClick={() => setMedicalModalOpen(true)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center shrink-0">
                <MsIcon name="medical_services" className="text-[20px]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-[13px] text-primary font-semibold">
                  Health & Medical Records
                </span>
                <span className="text-[12px] text-on-surface-variant truncate">
                  Annual physical, allergy charts
                </span>
              </div>
            </div>
            <MsIcon name="chevron_right" className="text-[18px] text-on-surface-variant shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setSecurityModalOpen(true)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center shrink-0">
                <MsIcon name="fingerprint" className="text-[20px]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-[13px] text-primary font-semibold">
                  Biometrics & Passcode
                </span>
                <span className="text-[12px] text-on-surface-variant truncate">
                  {biometricsEnabled
                    ? 'Fingerprint login enabled'
                    : 'Passcode lock only'}
                </span>
              </div>
            </div>
            <MsIcon name="chevron_right" className="text-[18px] text-on-surface-variant shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setReceiptsModalOpen(true)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center shrink-0">
                <MsIcon name="receipt_long" className="text-[20px]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-[13px] text-primary font-semibold">
                  Fee Receipts & Dues
                </span>
                <span className="text-[12px] text-secondary font-medium truncate">
                  {feePaid ? 'All cleared (Q3 & Term 2)' : 'Q3 Cleared · Term 2 ₹12,500 Due'}
                </span>
              </div>
            </div>
            <MsIcon name="chevron_right" className="text-[18px] text-on-surface-variant shrink-0" />
          </button>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setSignOutConfirmOpen(true)}
              className="w-full h-11 bg-surface-container-low hover:bg-error-container hover:text-on-error-container text-error font-label text-[13px] font-semibold rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              <MsIcon name="logout" className="text-[19px]" />
              <span>Sign Out from Device</span>
            </button>
          </div>
        </section>
      </div>

      {/* RFID Digital ID Card Modal */}
      <Modal
        open={rfidOpen}
        onClose={() => setRfidOpen(false)}
        maxWidthClass="max-w-sm"
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-full bg-gradient-to-br from-primary via-primary-container to-secondary rounded-xl p-5 text-on-primary flex flex-col justify-between h-48 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MsIcon name="contactless" className="text-[22px]" />
                <span className="font-label text-[11px] tracking-wider uppercase opacity-90 font-semibold">
                  DPIS Smart Access
                </span>
              </div>
              <span className="font-label text-[10px] bg-on-primary/20 px-2 py-0.5 rounded-full font-bold tabular-nums">
                2024-2025
              </span>
            </div>

            <div className="flex items-center justify-between text-left">
              <div>
                <p className="text-[20px] font-bold tracking-tight">
                  {STUDENT_PROFILE.name}
                </p>
                <p className="text-[12px] opacity-80 tabular-nums">
                  {STUDENT_PROFILE.shortClass} · Roll {STUDENT_PROFILE.rollNo}
                </p>
              </div>
              <div className="bg-surface-container-lowest p-1.5 rounded-lg shadow-sm">
                <MsIcon name="qr_code_2" className="text-[36px] text-primary" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] opacity-75 font-mono tabular-nums">
              <span>RFID: {STUDENT_PROFILE.rfidCode}</span>
              <span>TAGORE BLUE</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-[16px] text-primary font-bold">
              Digital Identity Verification
            </p>
            <p className="text-[12px] text-on-surface-variant">
              Hold near turnstile NFC reader or show QR at school checkpoint
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRfidOpen(false)}
            className="w-full h-11 bg-surface-container-high hover:bg-surface-container-highest text-primary font-label text-[13px] font-semibold rounded-xl transition-colors"
          >
            Done
          </button>
        </div>
      </Modal>

      {/* Live Bus Tracker Modal */}
      <Modal
        open={busModalOpen}
        onClose={() => setBusModalOpen(false)}
        title="Live Bus Route 14-B"
        subtitle={`Driver: ${STUDENT_PROFILE.driverName} · ETA 7 mins`}
      >
        <div className="space-y-3">
          {BUS_STOPS.map((stop) => (
            <div
              key={stop.name}
              className={`p-3 rounded-xl flex items-center justify-between gap-3 ${
                stop.status === 'current'
                  ? 'bg-secondary-fixed/60 border border-secondary/30'
                  : 'bg-surface-container-low'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <MsIcon
                  name={
                    stop.status === 'departed'
                      ? 'check_circle'
                      : stop.status === 'current'
                      ? 'directions_bus'
                      : 'radio_button_unchecked'
                  }
                  filled={stop.status !== 'upcoming'}
                  className={`text-[18px] shrink-0 ${
                    stop.status === 'current'
                      ? 'text-secondary'
                      : stop.status === 'departed'
                      ? 'text-emerald-600'
                      : 'text-outline'
                  }`}
                />
                <span className="text-[13px] font-semibold text-primary truncate">
                  {stop.name}
                </span>
              </div>
              <span className="font-label text-[11px] font-bold text-on-surface-variant shrink-0 tabular-nums">
                {stop.time}
              </span>
            </div>
          ))}
        </div>
      </Modal>

      {/* Health & Medical Records Modal */}
      <Modal
        open={medicalModalOpen}
        onClose={() => setMedicalModalOpen(false)}
        title="Health & Medical Records"
        subtitle={`Last Checkup: ${STUDENT_PROFILE.medicalSummary.lastCheckup}`}
      >
        <div className="grid grid-cols-2 gap-2.5 text-[13px]">
          <div className="p-3 rounded-xl bg-surface-container-low">
            <span className="font-label text-[10px] font-bold text-outline uppercase block">
              Height / Weight
            </span>
            <span className="font-bold text-primary tabular-nums">
              {STUDENT_PROFILE.medicalSummary.height} ·{' '}
              {STUDENT_PROFILE.medicalSummary.weight}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-surface-container-low">
            <span className="font-label text-[10px] font-bold text-outline uppercase block">
              Vision Screening
            </span>
            <span className="font-bold text-primary">
              {STUDENT_PROFILE.medicalSummary.vision}
            </span>
          </div>
          <div className="col-span-2 p-3 rounded-xl bg-surface-container-low">
            <span className="font-label text-[10px] font-bold text-outline uppercase block">
              Allergies
            </span>
            <span className="font-bold text-primary">
              {STUDENT_PROFILE.medicalSummary.allergies}
            </span>
          </div>
          <div className="col-span-2 p-3 rounded-xl bg-surface-container-low">
            <span className="font-label text-[10px] font-bold text-outline uppercase block">
              Immunization
            </span>
            <span className="font-semibold text-primary">
              {STUDENT_PROFILE.medicalSummary.immunization}
            </span>
          </div>
        </div>
      </Modal>

      {/* Biometrics & Passcode Modal */}
      <Modal
        open={securityModalOpen}
        onClose={() => setSecurityModalOpen(false)}
        title="Biometrics & Passcode"
        subtitle="Device access & parent verification settings"
      >
        <div className="space-y-4">
          <label className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low cursor-pointer">
            <div>
              <p className="text-[14px] font-bold text-primary">
                Fingerprint / Face Unlock
              </p>
              <p className="text-[12px] text-on-surface-variant">
                Require biometric confirmation for fee payments
              </p>
            </div>
            <input
              type="checkbox"
              checked={biometricsEnabled}
              onChange={onToggleBiometrics}
              className="w-5 h-5 accent-secondary rounded"
            />
          </label>
          <button
            type="button"
            onClick={() => setSecurityModalOpen(false)}
            className="w-full h-11 rounded-xl bg-primary text-on-primary font-bold text-[13px]"
          >
            Save Security Preferences
          </button>
        </div>
      </Modal>

      {/* Fee Receipts Modal */}
      <Modal
        open={receiptsModalOpen}
        onClose={() => setReceiptsModalOpen(false)}
        title="Fee Receipts & Dues"
        subtitle="Academic Session 2024-25"
      >
        <div className="space-y-2.5 text-[13px]">
          <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between">
            <div>
              <p className="font-bold text-primary">Term 1 Tuition & Lab Fee</p>
              <p className="text-[12px] text-on-surface-variant">
                Paid Jul 12, 2024 · Receipt #DPIS-74102
              </p>
            </div>
            <span className="font-bold text-emerald-700 tabular-nums">₹12,500</span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between">
            <div>
              <p className="font-bold text-primary">Term 2 Tuition, STEM & Activity</p>
              <p className="text-[12px] text-on-surface-variant">
                {feePaid ? 'Settled · Receipt #DPIS-88241' : 'Due Oct 30, 2024'}
              </p>
            </div>
            <span
              className={`font-bold tabular-nums ${
                feePaid ? 'text-emerald-700' : 'text-on-tertiary-container'
              }`}
            >
              {feePaid ? 'Paid' : '₹12,500 Due'}
            </span>
          </div>
        </div>
      </Modal>

      {/* Sign Out Confirmation Modal */}
      <Modal
        open={signOutConfirmOpen}
        onClose={() => setSignOutConfirmOpen(false)}
        title="Sign Out from Device?"
        subtitle="Your saved drafts and offline books remain stored on this device."
      >
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setSignOutConfirmOpen(false)}
            className="flex-1 h-11 rounded-xl bg-surface-container text-primary font-semibold text-[13px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setSignOutConfirmOpen(false);
              onSignOut();
            }}
            className="flex-1 h-11 rounded-xl bg-error text-on-error font-bold text-[13px]"
          >
            Sign Out
          </button>
        </div>
      </Modal>
    </div>
  );
}
