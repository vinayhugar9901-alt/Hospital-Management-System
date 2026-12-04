import React, { useState } from 'react';
import { TokenItem } from '../data/hospitalData';

interface TokensViewProps {
  currentToken: TokenItem;
  tokenQueue: TokenItem[];
  waitingTokenCount: number;
  onCallNextToken: () => void;
  onIssueToken: (patient: string, dept: string, doctor: string, room: string) => void;
}

const DEPT_DEFAULTS: Record<string, { doctor: string; room: string }> = {
  Cardiology: { doctor: 'Dr. Priya Nair', room: 'Room 204-A' },
  Orthopedics: { doctor: 'Dr. Marcus Chen', room: 'Room 108-B' },
  General: { doctor: 'Dr. Sarah Alverez', room: 'Room 102-A' },
  Pulmonology: { doctor: 'Dr. Aravind Rao', room: 'Room 210-C' },
  Neurology: { doctor: 'Dr. Elena Brooks', room: 'Room 305-A' },
};

export const TokensView: React.FC<TokensViewProps> = ({
  currentToken,
  tokenQueue,
  waitingTokenCount,
  onCallNextToken,
  onIssueToken,
}) => {
  const [patient, setPatient] = useState('');
  const [dept, setDept] = useState('Cardiology');

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient.trim()) return;
    const preset = DEPT_DEFAULTS[dept] ?? DEPT_DEFAULTS.General;
    onIssueToken(patient.trim(), dept, preset.doctor, preset.room);
    setPatient('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      {/* Left: Now Serving + Issue New Token */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Now serving · OPD Desk 1
            </span>
            <span className="font-mono text-mono-md text-light-secondary tabular-nums">
              {currentToken.code}
            </span>
          </header>

          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {currentToken.patient}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {currentToken.meta}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Checked in at {currentToken.issuedAt}
            </p>
          </div>

          <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {waitingTokenCount} waiting in queue
            </span>
            <button
              type="button"
              onClick={onCallNextToken}
              disabled={tokenQueue.length === 0}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 disabled:cursor-not-allowed font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Call next token
            </button>
          </footer>
        </article>

        {/* Issue Walk-in Token */}
        <form
          onSubmit={handleIssue}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h2 className="font-title text-title-md text-light-on-surface">
            Issue walk-in token
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Patient name
              </span>
              <input
                type="text"
                required
                value={patient}
                onChange={(e) => setPatient(e.target.value)}
                placeholder="Enter walk-in patient name"
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                OPD Department
              </span>
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {Object.keys(DEPT_DEFAULTS).map((d) => (
                  <option key={d} value={d}>
                    {d} ({DEPT_DEFAULTS[d].doctor})
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container-high text-light-on-surface font-label text-label-lg transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              confirmation_number
            </span>
            <span>Issue token</span>
          </button>
        </form>
      </div>

      {/* Right: Full Queue Table */}
      <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden">
        <div className="p-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Active OPD waiting list
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {tokenQueue.length} queued
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Token
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Patient
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Clinic / Doctor
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                  Issued
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {tokenQueue.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-gutter-md py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant"
                  >
                    All waiting tokens have been called. Issue a walk-in token to begin a new queue.
                  </td>
                </tr>
              ) : (
                tokenQueue.map((item, idx) => (
                  <tr
                    key={item.code}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-secondary tabular-nums whitespace-nowrap">
                      {item.code}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface whitespace-nowrap">
                      {item.patient}
                      {idx === 0 && (
                        <span className="ml-2 font-label text-label-sm text-light-primary">
                          · Next up
                        </span>
                      )}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {item.dept} · {item.doctor} · {item.room}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant text-right tabular-nums whitespace-nowrap">
                      {item.issuedAt}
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
