import React, { useMemo, useState } from 'react';
import { DoctorDutyStatus, DoctorRecord } from '../data/hospitalData';

interface DoctorsViewProps {
  doctors: DoctorRecord[];
  totalDoctors: number;
  onDutyCount: number;
  onCallCount: number;
  onCycleDutyStatus: (doctorId: string) => void;
}

function getDutyBadgeClasses(status: DoctorDutyStatus): string {
  switch (status) {
    case 'On Duty':
      return 'bg-success-container text-on-success-container';
    case 'On Call':
      return 'bg-warning-container text-on-warning-container';
    case 'Off Shift':
    default:
      return 'bg-light-surface-variant text-light-on-surface-variant';
  }
}

export const DoctorsView: React.FC<DoctorsViewProps> = ({
  doctors,
  totalDoctors,
  onDutyCount,
  onCallCount,
  onCycleDutyStatus,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | DoctorDutyStatus>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return doctors.filter((d) => {
      if (statusFilter !== 'All' && d.dutyStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q)
      );
    });
  }, [doctors, statusFilter, search]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Medical staff total
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {totalDoctors}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Across 7 clinical departments
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Currently on duty
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {onDutyCount}
          </span>
          <span className="font-body text-body-sm text-success">
            Active Shift A coverage
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            On call standby
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {onCallCount}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Emergency &amp; consult escalation
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="relative w-full sm:w-72">
          <span
            className="material-symbols-outlined text-title-md text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            aria-label="Search doctors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by physician or specialty..."
            className="w-full pl-9 pr-3 py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
          {(['All', 'On Duty', 'On Call', 'Off Shift'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1 rounded-sm font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === tab
                  ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        {filtered.map((doc) => (
          <article
            key={doc.id}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {doc.name}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {doc.department} · {doc.specialty}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCycleDutyStatus(doc.id)}
                title="Click to cycle duty status"
                className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity ${getDutyBadgeClasses(
                  doc.dutyStatus
                )}`}
              >
                {doc.dutyStatus}
              </button>
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                {doc.room}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {doc.activePatients} active patients
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
