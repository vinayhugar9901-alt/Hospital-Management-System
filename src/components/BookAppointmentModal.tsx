import React, { useState } from 'react';

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (payload: {
    patient: string;
    doctor: string;
    department: string;
    time: string;
    sortMinutes: number;
    room: string;
    issueToken: boolean;
    notes: string;
  }) => void;
}

const DOCTOR_OPTIONS = [
  { doctor: 'Dr. Priya Nair', department: 'Cardiology', room: 'Room 204-A' },
  { doctor: 'Dr. Marcus Chen', department: 'Orthopedics', room: 'Room 108-B' },
  { doctor: 'Dr. Sarah Alverez', department: 'General', room: 'Room 102-A' },
  { doctor: 'Dr. Aravind Rao', department: 'Pulmonology', room: 'Room 210-C' },
  { doctor: 'Dr. Elena Brooks', department: 'Neurology', room: 'Room 305-A' },
];

const TIME_SLOTS = [
  { label: '11:30 AM', minutes: 11 * 60 + 30 },
  { label: '12:00 PM', minutes: 12 * 60 },
  { label: '12:30 PM', minutes: 12 * 60 + 30 },
  { label: '01:30 PM', minutes: 13 * 60 + 30 },
  { label: '02:15 PM', minutes: 14 * 60 + 15 },
  { label: '03:00 PM', minutes: 15 * 60 },
];

export const BookAppointmentModal: React.FC<BookAppointmentModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [patient, setPatient] = useState('');
  const [doctorIdx, setDoctorIdx] = useState(0);
  const [slotIdx, setSlotIdx] = useState(0);
  const [notes, setNotes] = useState('');
  const [issueToken, setIssueToken] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient.trim()) return;
    const doc = DOCTOR_OPTIONS[doctorIdx] ?? DOCTOR_OPTIONS[0];
    const slot = TIME_SLOTS[slotIdx] ?? TIME_SLOTS[0];
    onConfirm({
      patient: patient.trim(),
      doctor: doc.doctor,
      department: doc.department,
      room: doc.room,
      time: slot.label,
      sortMinutes: slot.minutes,
      issueToken,
      notes: notes.trim(),
    });
    setPatient('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
    >
      <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
          <div>
            <h2 id="book-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Book appointment
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Friday, Dec 4, 2026 · Shift A
            </p>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="w-8 h-8 rounded-sm border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Patient full name
            </span>
            <input
              type="text"
              required
              autoFocus
              value={patient}
              onChange={(e) => setPatient(e.target.value)}
              placeholder="e.g. Kavya Menon"
              className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Attending physician
              </span>
              <select
                value={doctorIdx}
                onChange={(e) => setDoctorIdx(Number(e.target.value))}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {DOCTOR_OPTIONS.map((opt, idx) => (
                  <option key={opt.doctor} value={idx}>
                    {opt.doctor} · {opt.department}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Time slot
              </span>
              <select
                value={slotIdx}
                onChange={(e) => setSlotIdx(Number(e.target.value))}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none"
              >
                {TIME_SLOTS.map((slot, idx) => (
                  <option key={slot.label} value={idx}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Visit reason (optional)
            </span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Initial cardiology evaluation"
              className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex items-center gap-gutter-sm cursor-pointer">
            <input
              type="checkbox"
              checked={issueToken}
              onChange={(e) => setIssueToken(e.target.checked)}
              className="w-4 h-4 accent-light-primary rounded-sm"
            />
            <span className="font-body text-body-md text-light-on-surface">
              Issue OPD waiting token immediately
            </span>
          </label>

          <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors cursor-pointer"
            >
              Confirm booking
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};
