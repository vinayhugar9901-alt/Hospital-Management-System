import React, { useMemo, useState } from 'react';
import { InvoiceRecord, InvoiceStatus } from '../data/hospitalData';

interface BillingViewProps {
  invoices: InvoiceRecord[];
  pendingBillsCount: number;
  unpaidAmount: number;
  onToggleInvoicePaid: (invoiceId: string) => void;
  onAddInvoice: (patient: string, department: string, amount: number) => void;
}

function getInvoiceBadgeClasses(status: InvoiceStatus): string {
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

export const BillingView: React.FC<BillingViewProps> = ({
  invoices,
  pendingBillsCount,
  unpaidAmount,
  onToggleInvoicePaid,
  onAddInvoice,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | InvoiceStatus>('All');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [patient, setPatient] = useState('');
  const [department, setDepartment] = useState('Cardiology');
  const [amount, setAmount] = useState('450');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return invoices.filter((inv) => {
      if (statusFilter !== 'All' && inv.status !== statusFilter) return false;
      if (!q) return true;
      return (
        inv.invoiceNumber.toLowerCase().includes(q) ||
        inv.patient.toLowerCase().includes(q) ||
        inv.department.toLowerCase().includes(q)
      );
    });
  }, [invoices, statusFilter, search]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!patient.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) return;
    onAddInvoice(patient.trim(), department, numericAmount);
    setPatient('');
    setAmount('450');
    setShowCreate(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Pending &amp; overdue bills
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {pendingBillsCount}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Discharge clearance queue
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Outstanding balance
          </span>
          <span className="font-headline text-headline-lg text-light-secondary tabular-nums">
            ${unpaidAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Updated live as invoices settle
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
                aria-label="Search invoices"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search invoice # or patient..."
                className="w-full pl-9 pr-3 py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
              {(['All', 'Pending', 'Overdue', 'Paid'] as const).map((tab) => (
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

          <button
            type="button"
            onClick={() => setShowCreate((prev) => !prev)}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container-high text-light-on-surface font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {showCreate ? 'close' : 'receipt_long'}
            </span>
            <span>{showCreate ? 'Cancel' : 'Create invoice'}</span>
          </button>
        </div>

        {showCreate && (
          <form
            onSubmit={handleCreate}
            className="p-gutter-lg border-b border-light-outline-variant bg-light-surface-container-low grid grid-cols-1 sm:grid-cols-4 gap-gutter-md items-end"
          >
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Patient name
              </span>
              <input
                type="text"
                required
                value={patient}
                onChange={(e) => setPatient(e.target.value)}
                placeholder="e.g. Meera Kapoor"
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Department
              </span>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="Cardiology">Cardiology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="General Medicine">General Medicine</option>
                <option value="Pulmonology">Pulmonology</option>
                <option value="Neurology">Neurology</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Amount (USD)
              </span>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="px-gutter-md py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Issue invoice
            </button>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Invoice
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Patient
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Department
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Date
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Status
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                  Amount
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-gutter-md py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant"
                  >
                    No invoices found matching your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((inv) => (
                  <tr
                    key={inv.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {inv.invoiceNumber}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface font-medium whitespace-nowrap">
                      {inv.patient}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {inv.department}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">
                      {inv.date}
                    </td>
                    <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${getInvoiceBadgeClasses(
                          inv.status
                        )}`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface text-right tabular-nums whitespace-nowrap">
                      ${inv.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onToggleInvoicePaid(inv.id)}
                        className="px-gutter-sm py-1 rounded-sm border border-light-outline-variant bg-light-surface hover:bg-light-surface-container-high font-label text-label-sm text-light-on-surface transition-colors cursor-pointer"
                      >
                        {inv.status === 'Paid' ? 'Reopen' : 'Mark paid'}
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
