import React, { useState } from 'react';
import { ModuleId } from '../data/hospitalData';

interface SidebarProps {
  activeModule: ModuleId;
  onSelectModule: (module: ModuleId) => void;
  waitingTokenCount: number;
}

interface NavItem {
  id: ModuleId;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'patients', label: 'Patients', icon: 'personal_injury' },
  { id: 'doctors', label: 'Doctors', icon: 'stethoscope' },
  { id: 'appointments', label: 'Appointments', icon: 'calendar_month' },
  { id: 'tokens', label: 'Waiting tokens', icon: 'confirmation_number' },
  { id: 'rooms', label: 'Rooms', icon: 'bed' },
  { id: 'billing', label: 'Billing', icon: 'receipt_long' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  waitingTokenCount,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleNavClick = (id: ModuleId) => {
    onSelectModule(id);
    setMobileNavOpen(false);
  };

  return (
    <aside
      id="sidebar"
      className="w-full lg:w-60 lg:min-h-screen shrink-0 bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col justify-between p-gutter-md"
    >
      <div className="flex flex-col gap-gutter-lg">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-gutter-sm py-gutter-xs">
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
          >
            <div className="w-8 h-8 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                local_hospital
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface leading-tight">
                Meridian
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                General Clinic
              </span>
            </div>
          </button>

          <button
            id="mobile-nav-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileNavOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav
          id="primary-nav"
          aria-label="Hospital modules"
          className={`${mobileNavOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-gutter-xs`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-gutter-sm py-gutter-sm rounded-sm transition-colors duration-state-change text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface'
                }`}
              >
                <span className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-title-md shrink-0"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                    {item.label}
                  </span>
                </span>

                {item.id === 'tokens' && (
                  <span
                    id="nav-token-count"
                    role="status"
                    className={`inline-flex items-center justify-center px-gutter-sm py-0.5 rounded-full tabular-nums ${
                      isActive
                        ? 'bg-light-primary-container text-light-on-primary-container'
                        : 'bg-light-surface-variant text-light-on-surface-variant'
                    }`}
                  >
                    <span className="font-label text-label-sm">{waitingTokenCount}</span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Coordinator Footer */}
      <div className="hidden lg:flex items-center gap-gutter-sm px-gutter-sm pt-gutter-md border-t border-light-outline-variant">
        <div className="w-8 h-8 rounded-full bg-light-surface-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
          <span className="font-label text-label-md">NK</span>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-label text-label-md text-light-on-surface truncate">
            Nadia Kapoor
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant truncate">
            Front Desk Lead
          </span>
        </div>
      </div>
    </aside>
  );
};
