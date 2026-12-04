import React from 'react';
import { ModuleId } from '../data/hospitalData';

interface TopBarProps {
  activeModule: ModuleId;
  onBookAppointment: () => void;
}

const MODULE_TITLES: Record<ModuleId, string> = {
  dashboard: 'Operations dashboard',
  patients: 'Patients directory',
  doctors: 'Doctors & duty roster',
  appointments: 'Appointments schedule',
  tokens: 'Waiting tokens desk',
  rooms: 'Rooms & bed turnover',
  billing: 'Billing & clearance',
};

export const TopBar: React.FC<TopBarProps> = ({ activeModule, onBookAppointment }) => {
  return (
    <header className="bg-light-surface border-b border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          {MODULE_TITLES[activeModule]}
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          Friday, Dec 4, 2026 · Shift A (08:00 AM – 04:00 PM)
        </p>
      </div>
      <div className="flex items-center gap-gutter-sm">
        <button
          id="book-appointment-btn"
          type="button"
          onClick={onBookAppointment}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span className="font-label text-label-lg">Book appointment</span>
        </button>
      </div>
    </header>
  );
};
