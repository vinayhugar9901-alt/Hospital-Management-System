import React, { useMemo, useState } from 'react';
import { AppointmentRecord, AppointmentStatus } from '../data/hospitalData';

interface AppointmentsViewProps {
  appointments: AppointmentRecord[];
  totalAppointmentsCount: number;
  completedCount: number;
  upcomingCount: number;
  onCycleStatus: (id: string) => void;
  onOpenBooking: () => void;
}

function getBadgeClasses(status: AppointmentStatus): string {
  switch (status) {
    case 'Consulting':
    case 'Completed':
      return 'bg-success-container text-on-success-container';
    case 'Arrived':
    case 'Waiting':
      return 'bg-warning-container text-on-warning-container';
    case 'Scheduled':
    default:
      return 'bg-light-surface-variant text-light-on-surface-variant';
  }
}

export const AppointmentsView: React.FC<AppointmentsViewProps> = ({
  appointments,
  totalAppointmentsCount,
  completedCount,
  upcomingCount,
  onCycleStatus,
  onOpenBooking,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return [...appointments]
      .sort((a, b) => a.sortMinutes - b.sortMinutes)
      .filter((a) => {
        if (statusFilter !== 'All' && a.status !== statusFilter) return false;
        if (!q) return true;
        return (
          a.patient.toLowerCase().includes(q) ||
          a.doctor.toLowerCase().includes(q) ||
          a.department.toLowerCase().includes(q) ||
          a.room.toLowerCase().includes(q)
        );
      });
  }, [appointments, search, statusFilter]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Total scheduled today
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {totalAppointmentsCount}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Shift A &amp; Shift B slots
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Completed consultations
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {completedCount}
          </span>
          <span className="font-body text-body-sm text-success">
            Cleared for billing or follow-up
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Upcoming &amp; active
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {upcomingCount}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            In queue or expected today
          </span>
        </div>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden">
        <div className="p-gutter-md border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="relative w-full sm:w-72">
              <span
                className="material-symbols-outlined text-title-md text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                aria-label="Search all appointments"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by patient, doctor, or room..."
                className="w-full pl-9 pr-3 py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
              {(
                ['All', 'Consulting', 'Arrived', 'Waiting', 'Scheduled', 'Completed'] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-2.5 py-1 rounded-sm font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>New slot</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Time
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Patient
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Doctor &amp; Dept
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Room
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Clinical note
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-gutter-md py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant"
                  >
                    No appointments match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((apt) => (
                  <tr
                    key={apt.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {apt.time}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface font-medium whitespace-nowrap">
                      {apt.patient}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {apt.doctor} · {apt.department}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant whitespace-nowrap">
                      {apt.room}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant max-w-xs truncate">
                      {apt.notes ?? 'Standard consultation'}
                    </td>
                    <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onCycleStatus(apt.id)}
                        className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm cursor-pointer hover:opacity-85 transition-opacity ${getBadgeClasses(
                          apt.status
                        )}`}
                      >
                        {apt.status}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
