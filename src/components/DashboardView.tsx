import React, { useMemo, useState } from 'react';
import {
  AppointmentRecord,
  AppointmentStatus,
  InvoiceRecord,
  ModuleId,
  RoomRecord,
  TokenItem,
} from '../data/hospitalData';

interface DashboardMetrics {
  totalPatients: number;
  admittedToday: number;
  outpatientCount: number;
  inpatientCount: number;
  availableRooms: number;
  totalRooms: number;
  occupancyPercent: number;
  availableGeneralRooms: number;
  availableIcuRooms: number;
  totalDoctors: number;
  onDutyDoctors: number;
  onCallDoctors: number;
  totalAppointments: number;
  completedAppointments: number;
  upcomingAppointments: number;
  waitingTokenCount: number;
  pendingBillsCount: number;
  unpaidAmount: number;
}

interface DashboardViewProps {
  metrics: DashboardMetrics;
  appointments: AppointmentRecord[];
  invoices: InvoiceRecord[];
  currentToken: TokenItem;
  tokenQueue: TokenItem[];
  rooms: RoomRecord[];
  onCallNextToken: () => void;
  onToggleRoom: (roomId: string) => void;
  onNavigate: (module: ModuleId) => void;
  onCycleAppointmentStatus: (appointmentId: string) => void;
  onToggleInvoicePaid: (invoiceId: string) => void;
}

type SortKey = 'time' | 'patient' | 'doctor' | 'status';

function getAppointmentBadgeClasses(status: AppointmentStatus): string {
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

function getInvoiceBadgeClasses(status: InvoiceRecord['status']): string {
  switch (status) {
    case 'Paid':
      return 'bg-success-container text-on-success-container';
    case 'Overdue':
      return 'bg-light-error-container text-light-on-error-container';
    case 'Pending':
    default:
      return 'bg-warning-container text-on-warning-container';
  }
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  appointments,
  invoices,
  currentToken,
  tokenQueue,
  rooms,
  onCallNextToken,
  onToggleRoom,
  onNavigate,
  onCycleAppointmentStatus,
  onToggleInvoicePaid,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('time');
  const [sortAsc, setSortAsc] = useState(true);

  const dashboardAppointments = useMemo(() => {
    const activeSet = appointments.filter((apt) => apt.status !== 'Completed');
    const query = searchQuery.toLowerCase().trim();
    const filtered = activeSet.filter((apt) => {
      if (!query) return true;
      return (
        apt.time.toLowerCase().includes(query) ||
        apt.patient.toLowerCase().includes(query) ||
        apt.doctor.toLowerCase().includes(query) ||
        apt.department.toLowerCase().includes(query) ||
        apt.status.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'time') {
        cmp = a.sortMinutes - b.sortMinutes;
      } else if (sortKey === 'patient') {
        cmp = a.patient.localeCompare(b.patient);
      } else if (sortKey === 'doctor') {
        cmp = a.doctor.localeCompare(b.doctor);
      } else {
        cmp = a.status.localeCompare(b.status);
      }
      return sortAsc ? cmp : -cmp;
    });

    return sorted.slice(0, 5);
  }, [appointments, searchQuery, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const featuredRooms = useMemo(
    () => rooms.filter((r) => r.featuredOnDashboard),
    [rooms]
  );

  const recentInvoices = useMemo(() => invoices.slice(0, 3), [invoices]);

  return (
    <div className="flex flex-col gap-section">
      {/* 6-Metric Bento Strip: 2 Hero + 4 Compact */}
      <section aria-label="Hospital key metrics" className="flex flex-col gap-gutter-md">
        {/* Row 1: 2 Hero Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Hero 1: Total Patients */}
          <article
            onClick={() => onNavigate('patients')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('patients');
              }
            }}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                Total patients
              </h2>
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                personal_injury
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
              <p className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums">
                {metrics.totalPatients.toLocaleString()}
              </p>
              <p className="font-body text-body-sm text-success tabular-nums">
                +{metrics.admittedToday} admitted today
              </p>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums pt-gutter-sm border-t border-light-outline-variant">
              {metrics.outpatientCount.toLocaleString()} Outpatient · {metrics.inpatientCount.toLocaleString()} Inpatient
            </p>
          </article>

          {/* Hero 2: Available Rooms */}
          <article
            onClick={() => onNavigate('rooms')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('rooms');
              }
            }}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                Available rooms
              </h2>
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                bed
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
              <p
                id="available-rooms-metric"
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums"
              >
                {metrics.availableRooms} / {metrics.totalRooms}
              </p>
              <p className="font-body text-body-sm text-light-secondary tabular-nums">
                {metrics.occupancyPercent}% occupied
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
              <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                <div
                  className="h-2 rounded-full bg-light-primary transition-all duration-surface-enter"
                  style={{ width: `${metrics.occupancyPercent}%` }}
                />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {metrics.availableGeneralRooms} General Ward · {metrics.availableIcuRooms} ICU beds ready
              </p>
            </div>
          </article>
        </div>

        {/* Row 2: 4 Compact Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {/* Doctors */}
          <article
            onClick={() => onNavigate('doctors')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('doctors');
              }
            }}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                Doctors
              </h2>
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                stethoscope
              </span>
            </header>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {metrics.totalDoctors}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {metrics.onDutyDoctors} on duty · {metrics.onCallDoctors} on call
            </p>
          </article>

          {/* Appointments */}
          <article
            onClick={() => onNavigate('appointments')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('appointments');
              }
            }}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                Appointments
              </h2>
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                calendar_month
              </span>
            </header>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {metrics.totalAppointments}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {metrics.completedAppointments} completed · {metrics.upcomingAppointments} upcoming
            </p>
          </article>

          {/* Waiting Tokens */}
          <article
            onClick={() => onNavigate('tokens')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('tokens');
              }
            }}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                Waiting tokens
              </h2>
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                confirmation_number
              </span>
            </header>
            <p
              id="kpi-token-count"
              className="font-headline text-headline-lg text-light-on-surface tabular-nums"
            >
              {metrics.waitingTokenCount}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Avg wait {metrics.waitingTokenCount > 0 ? Math.max(4, metrics.waitingTokenCount + 6) : 0} min
            </p>
          </article>

          {/* Pending Bills */}
          <article
            onClick={() => onNavigate('billing')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('billing');
              }
            }}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                Pending bills
              </h2>
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                receipt_long
              </span>
            </header>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {metrics.pendingBillsCount}
            </p>
            <p className="font-body text-body-sm text-light-secondary tabular-nums">
              ${metrics.unpaidAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} unpaid
            </p>
          </article>
        </div>
      </section>

      {/* 2-Column Operational Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left Column: Today's Appointments & Billing Pulse */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Today&apos;s appointments
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary tabular-nums transition-colors cursor-pointer"
            >
              Showing {dashboardAppointments.length} of {metrics.totalAppointments}
            </button>
          </div>

          <div className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden">
            <div className="p-gutter-md border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="relative w-full sm:w-72">
                <span
                  className="material-symbols-outlined text-title-md text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="appointment-search"
                  type="search"
                  aria-label="Search appointments"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by patient or doctor..."
                  className="w-full pl-9 pr-3 py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Click status to advance
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    {(
                      [
                        { key: 'time', label: 'Time' },
                        { key: 'patient', label: 'Patient' },
                        { key: 'doctor', label: 'Doctor' },
                        { key: 'status', label: 'Status' },
                      ] as const
                    ).map((col) => (
                      <th
                        key={col.key}
                        scope="col"
                        aria-sort={
                          sortKey === col.key
                            ? sortAsc
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                        className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant"
                      >
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className="inline-flex items-center gap-1 hover:text-light-on-surface transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{col.label}</span>
                          {sortKey === col.key && (
                            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                              {sortAsc ? 'arrow_upward' : 'arrow_downward'}
                            </span>
                          )}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody id="appointments-tbody" className="divide-y divide-light-outline-variant">
                  {dashboardAppointments.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-gutter-md py-gutter-lg text-center font-body text-body-md text-light-on-surface-variant"
                      >
                        No appointments match &ldquo;{searchQuery}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    dashboardAppointments.map((apt) => (
                      <tr
                        key={apt.id}
                        className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                      >
                        <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                          {apt.time}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface whitespace-nowrap">
                          {apt.patient}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                          {apt.doctor} · {apt.department}
                        </td>
                        <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onCycleAppointmentStatus(apt.id)}
                            title="Advance appointment status"
                            className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm cursor-pointer transition-opacity hover:opacity-85 ${getAppointmentBadgeClasses(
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

          {/* Billing Pulse Table */}
          <div className="flex items-baseline justify-between gap-gutter-sm pt-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Recent billing activity
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('billing')}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
            >
              Discharge clearance queue
            </button>
          </div>

          <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    Invoice
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    Patient
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    Status
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {recentInvoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {inv.invoiceNumber}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface whitespace-nowrap">
                      {inv.patient}
                    </td>
                    <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onToggleInvoicePaid(inv.id)}
                        title={inv.status === 'Paid' ? 'Reopen invoice' : 'Mark as paid'}
                        className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm cursor-pointer transition-opacity hover:opacity-85 ${getInvoiceBadgeClasses(
                          inv.status
                        )}`}
                      >
                        {inv.status}
                      </button>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface text-right tabular-nums whitespace-nowrap">
                      ${inv.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Live Token Queue & Room Turnover */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {/* Live Token Queue */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Live token queue
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('tokens')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
              >
                OPD Desk 1
              </button>
            </div>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Now serving
                </span>
                <span
                  id="current-token-code"
                  className="font-mono text-mono-md text-light-secondary tabular-nums"
                >
                  {currentToken.code}
                </span>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3
                  id="current-token-patient"
                  className="font-title text-title-md text-light-on-surface"
                >
                  {currentToken.patient}
                </h3>
                <p
                  id="current-token-meta"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {currentToken.meta}
                </p>
              </div>

              {/* Up Next Queue */}
              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Up next
                </span>
                <ul id="next-tokens-list" className="flex flex-col gap-gutter-xs">
                  {tokenQueue.length === 0 ? (
                    <li className="py-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                      No further tokens in queue
                    </li>
                  ) : (
                    tokenQueue.slice(0, 3).map((item) => (
                      <li
                        key={item.code}
                        className="flex items-center justify-between py-gutter-xs"
                      >
                        <span className="font-body text-body-md text-light-on-surface">
                          {item.patient} · {item.dept}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {item.code}
                        </span>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {tokenQueue.length > 0 ? 'Click to advance queue' : 'Queue cleared'}
                </span>
                <button
                  id="call-next-token-btn"
                  type="button"
                  onClick={onCallNextToken}
                  disabled={tokenQueue.length === 0}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-lg">Call next token</span>
                </button>
              </footer>
            </article>
          </div>

          {/* Room Availability Quick Toggle */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Room turnover
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Click a room to toggle
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm items-stretch">
              {featuredRooms.map((room) => {
                const isAvailable = room.state === 'available';
                return (
                  <div
                    key={room.id}
                    role="button"
                    tabIndex={0}
                    data-room-toggle
                    data-room-state={room.state}
                    onClick={() => onToggleRoom(room.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleRoom(room.id);
                      }
                    }}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md flex flex-col justify-between gap-gutter-xs cursor-pointer hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {room.name}
                      </h3>
                      <span
                        data-room-badge
                        className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                          isAvailable
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {isAvailable ? 'Available' : 'Occupied'}
                      </span>
                    </header>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {room.ward}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
