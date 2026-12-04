/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AppointmentsView } from './components/AppointmentsView';
import { BillingView } from './components/BillingView';
import { BookAppointmentModal } from './components/BookAppointmentModal';
import { DashboardView } from './components/DashboardView';
import { DoctorsView } from './components/DoctorsView';
import { PatientsView } from './components/PatientsView';
import { RoomsView } from './components/RoomsView';
import { Sidebar } from './components/Sidebar';
import { TokensView } from './components/TokensView';
import { TopBar } from './components/TopBar';
import {
  AppointmentRecord,
  AppointmentStatus,
  BASE_METRICS,
  DoctorDutyStatus,
  DoctorRecord,
  INITIAL_APPOINTMENTS,
  INITIAL_CURRENT_TOKEN,
  INITIAL_DOCTORS,
  INITIAL_INVOICES,
  INITIAL_PATIENTS,
  INITIAL_ROOMS,
  INITIAL_TOKEN_QUEUE,
  InvoiceRecord,
  ModuleId,
  PatientRecord,
  RoomRecord,
  TokenItem,
} from './data/hospitalData';

const INITIAL_NON_ICU_AVAILABLE = INITIAL_ROOMS.filter(
  (r) => r.category !== 'ICU' && r.state === 'available'
).length;

const INITIAL_ICU_AVAILABLE = INITIAL_ROOMS.filter(
  (r) => r.category === 'ICU' && r.state === 'available'
).length;

const INITIAL_ON_DUTY_SAMPLE = INITIAL_DOCTORS.filter(
  (d) => d.dutyStatus === 'On Duty'
).length;

const INITIAL_ON_CALL_SAMPLE = INITIAL_DOCTORS.filter(
  (d) => d.dutyStatus === 'On Call'
).length;

const INITIAL_COMPLETED_APTS = INITIAL_APPOINTMENTS.filter(
  (a) => a.status === 'Completed'
).length;

const INITIAL_PENDING_INVOICES = INITIAL_INVOICES.filter(
  (i) => i.status !== 'Paid'
).length;

const INITIAL_UNPAID_SUM = INITIAL_INVOICES.filter(
  (i) => i.status !== 'Paid'
).reduce((acc, i) => acc + i.amount, 0);

const APPOINTMENT_CYCLE: AppointmentStatus[] = [
  'Scheduled',
  'Arrived',
  'Waiting',
  'Consulting',
  'Completed',
];

const DUTY_CYCLE: DoctorDutyStatus[] = ['On Duty', 'On Call', 'Off Shift'];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(INITIAL_APPOINTMENTS);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [currentToken, setCurrentToken] = useState<TokenItem>(INITIAL_CURRENT_TOKEN);
  const [tokenQueue, setTokenQueue] = useState<TokenItem[]>(INITIAL_TOKEN_QUEUE);
  const [nextTokenNumber, setNextTokenNumber] = useState(51);
  const [rooms, setRooms] = useState<RoomRecord[]>(INITIAL_ROOMS);
  const [patients, setPatients] = useState<PatientRecord[]>(INITIAL_PATIENTS);
  const [doctors, setDoctors] = useState<DoctorRecord[]>(INITIAL_DOCTORS);

  const metrics = useMemo(() => {
    const addedPatients = patients.length - INITIAL_PATIENTS.length;
    const addedOutpatients = patients.filter((p) => p.careType === 'Outpatient').length -
      INITIAL_PATIENTS.filter((p) => p.careType === 'Outpatient').length;
    const addedInpatients = patients.filter((p) => p.careType === 'Inpatient').length -
      INITIAL_PATIENTS.filter((p) => p.careType === 'Inpatient').length;

    const currentNonIcuAvailable = rooms.filter(
      (r) => r.category !== 'ICU' && r.state === 'available'
    ).length;
    const currentIcuAvailable = rooms.filter(
      (r) => r.category === 'ICU' && r.state === 'available'
    ).length;

    const availableGeneralRooms = Math.max(
      0,
      10 + (currentNonIcuAvailable - INITIAL_NON_ICU_AVAILABLE)
    );
    const availableIcuRooms = Math.max(
      0,
      4 + (currentIcuAvailable - INITIAL_ICU_AVAILABLE)
    );
    const availableRooms = Math.min(
      BASE_METRICS.totalRooms,
      availableGeneralRooms + availableIcuRooms
    );
    const occupancyPercent = Math.round(
      ((BASE_METRICS.totalRooms - availableRooms) / BASE_METRICS.totalRooms) * 100
    );

    const currentOnDuty = doctors.filter((d) => d.dutyStatus === 'On Duty').length;
    const currentOnCall = doctors.filter((d) => d.dutyStatus === 'On Call').length;
    const onDutyDoctors = Math.max(
      0,
      28 + (currentOnDuty - INITIAL_ON_DUTY_SAMPLE)
    );
    const onCallDoctors = Math.max(
      0,
      8 + (currentOnCall - INITIAL_ON_CALL_SAMPLE)
    );

    const addedApts = appointments.length - INITIAL_APPOINTMENTS.length;
    const currentCompleted = appointments.filter((a) => a.status === 'Completed').length;
    const completedDelta = currentCompleted - INITIAL_COMPLETED_APTS;
    const totalAppointments = BASE_METRICS.baseTotalAppointments + addedApts;
    const completedAppointments = Math.max(
      0,
      BASE_METRICS.baseCompletedAppointments + completedDelta
    );
    const upcomingAppointments = Math.max(0, totalAppointments - completedAppointments);

    const currentPendingInvoices = invoices.filter((i) => i.status !== 'Paid').length;
    const currentUnpaidSum = invoices
      .filter((i) => i.status !== 'Paid')
      .reduce((acc, i) => acc + i.amount, 0);

    const pendingBillsCount = Math.max(
      0,
      BASE_METRICS.basePendingBillsCount + (currentPendingInvoices - INITIAL_PENDING_INVOICES)
    );
    const unpaidAmount = Math.max(
      0,
      BASE_METRICS.baseUnpaidAmount + (currentUnpaidSum - INITIAL_UNPAID_SUM)
    );

    return {
      totalPatients: BASE_METRICS.totalPatients + addedPatients,
      admittedToday: BASE_METRICS.admittedToday + addedPatients,
      outpatientCount: BASE_METRICS.outpatientCount + addedOutpatients,
      inpatientCount: BASE_METRICS.inpatientCount + addedInpatients,
      availableRooms,
      totalRooms: BASE_METRICS.totalRooms,
      occupancyPercent,
      availableGeneralRooms,
      availableIcuRooms,
      totalDoctors: BASE_METRICS.totalDoctors,
      onDutyDoctors,
      onCallDoctors,
      totalAppointments,
      completedAppointments,
      upcomingAppointments,
      waitingTokenCount: tokenQueue.length,
      pendingBillsCount,
      unpaidAmount,
    };
  }, [patients, rooms, doctors, appointments, invoices, tokenQueue.length]);

  const handleCallNextToken = () => {
    if (tokenQueue.length === 0) return;
    const [next, ...rest] = tokenQueue;
    setCurrentToken(next);
    setTokenQueue(rest);
  };

  const handleIssueToken = (
    patient: string,
    dept: string,
    doctor: string,
    room: string
  ) => {
    const code = `#T-0${nextTokenNumber}`;
    setNextTokenNumber((n) => n + 1);
    const newToken: TokenItem = {
      code,
      patient,
      dept,
      doctor,
      room,
      meta: `${dept} OPD · ${doctor} · ${room}`,
      issuedAt: 'Just now',
    };
    setTokenQueue((prev) => [...prev, newToken]);
  };

  const handleToggleRoom = (roomId: string) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              state: room.state === 'available' ? 'occupied' : 'available',
            }
          : room
      )
    );
  };

  const handleCycleAppointmentStatus = (appointmentId: string) => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id !== appointmentId) return apt;
        const idx = APPOINTMENT_CYCLE.indexOf(apt.status);
        const nextStatus = APPOINTMENT_CYCLE[(idx + 1) % APPOINTMENT_CYCLE.length];
        return { ...apt, status: nextStatus };
      })
    );
  };

  const handleToggleInvoicePaid = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        return {
          ...inv,
          status: inv.status === 'Paid' ? 'Pending' : 'Paid',
        };
      })
    );
  };

  const handleAddInvoice = (patient: string, department: string, amount: number) => {
    const nextNum = 8822 + (invoices.length - INITIAL_INVOICES.length);
    const newInvoice: InvoiceRecord = {
      id: `inv-${nextNum}`,
      invoiceNumber: `#INV-${nextNum}`,
      patient,
      department,
      date: 'Dec 4, 2026',
      status: 'Pending',
      amount,
    };
    setInvoices((prev) => [newInvoice, ...prev]);
  };

  const handleAddPatient = (
    payload: Omit<PatientRecord, 'id' | 'mrn' | 'admittedDate'>
  ) => {
    const nextMrn = 40920 + (patients.length - INITIAL_PATIENTS.length);
    const newPatient: PatientRecord = {
      ...payload,
      id: `pat-${Date.now()}`,
      mrn: `MGC-${nextMrn}`,
      admittedDate: 'Dec 4, 2026',
    };
    setPatients((prev) => [newPatient, ...prev]);
  };

  const handleUpdatePatientStatus = (
    id: string,
    status: PatientRecord['status']
  ) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const handleCycleDutyStatus = (doctorId: string) => {
    setDoctors((prev) =>
      prev.map((doc) => {
        if (doc.id !== doctorId) return doc;
        const idx = DUTY_CYCLE.indexOf(doc.dutyStatus);
        const nextStatus = DUTY_CYCLE[(idx + 1) % DUTY_CYCLE.length];
        return { ...doc, dutyStatus: nextStatus };
      })
    );
  };

  const handleBookAppointment = (payload: {
    patient: string;
    doctor: string;
    department: string;
    time: string;
    sortMinutes: number;
    room: string;
    issueToken: boolean;
    notes: string;
  }) => {
    const newAppointment: AppointmentRecord = {
      id: `apt-${Date.now()}`,
      time: payload.time,
      sortMinutes: payload.sortMinutes,
      patient: payload.patient,
      doctor: payload.doctor,
      department: payload.department,
      room: payload.room,
      status: payload.issueToken ? 'Waiting' : 'Scheduled',
      notes: payload.notes || undefined,
    };
    setAppointments((prev) => [newAppointment, ...prev]);
    if (payload.issueToken) {
      handleIssueToken(
        payload.patient,
        payload.department,
        payload.doctor,
        payload.room
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body">
      <Sidebar
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        waitingTokenCount={metrics.waitingTokenCount}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeModule={activeModule}
          onBookAppointment={() => setBookingModalOpen(true)}
        />

        <main className="flex-1 px-gutter-lg lg:px-gutter-xl py-gutter-xl flex flex-col gap-section max-w-7xl w-full mx-auto">
          {activeModule === 'dashboard' && (
            <DashboardView
              metrics={metrics}
              appointments={appointments}
              invoices={invoices}
              currentToken={currentToken}
              tokenQueue={tokenQueue}
              rooms={rooms}
              onCallNextToken={handleCallNextToken}
              onToggleRoom={handleToggleRoom}
              onNavigate={setActiveModule}
              onCycleAppointmentStatus={handleCycleAppointmentStatus}
              onToggleInvoicePaid={handleToggleInvoicePaid}
            />
          )}

          {activeModule === 'patients' && (
            <PatientsView
              patients={patients}
              totalPatientsCount={metrics.totalPatients}
              outpatientCount={metrics.outpatientCount}
              inpatientCount={metrics.inpatientCount}
              admittedToday={metrics.admittedToday}
              doctors={doctors.map((d) => d.name)}
              onAddPatient={handleAddPatient}
              onUpdatePatientStatus={handleUpdatePatientStatus}
            />
          )}

          {activeModule === 'doctors' && (
            <DoctorsView
              doctors={doctors}
              totalDoctors={metrics.totalDoctors}
              onDutyCount={metrics.onDutyDoctors}
              onCallCount={metrics.onCallDoctors}
              onCycleDutyStatus={handleCycleDutyStatus}
            />
          )}

          {activeModule === 'appointments' && (
            <AppointmentsView
              appointments={appointments}
              totalAppointmentsCount={metrics.totalAppointments}
              completedCount={metrics.completedAppointments}
              upcomingCount={metrics.upcomingAppointments}
              onCycleStatus={handleCycleAppointmentStatus}
              onOpenBooking={() => setBookingModalOpen(true)}
            />
          )}

          {activeModule === 'tokens' && (
            <TokensView
              currentToken={currentToken}
              tokenQueue={tokenQueue}
              waitingTokenCount={metrics.waitingTokenCount}
              onCallNextToken={handleCallNextToken}
              onIssueToken={handleIssueToken}
            />
          )}

          {activeModule === 'rooms' && (
            <RoomsView
              rooms={rooms}
              availableRooms={metrics.availableRooms}
              totalRooms={metrics.totalRooms}
              occupancyPercent={metrics.occupancyPercent}
              availableGeneralRooms={metrics.availableGeneralRooms}
              availableIcuRooms={metrics.availableIcuRooms}
              onToggleRoom={handleToggleRoom}
            />
          )}

          {activeModule === 'billing' && (
            <BillingView
              invoices={invoices}
              pendingBillsCount={metrics.pendingBillsCount}
              unpaidAmount={metrics.unpaidAmount}
              onToggleInvoicePaid={handleToggleInvoicePaid}
              onAddInvoice={handleAddInvoice}
            />
          )}
        </main>
      </div>

      <BookAppointmentModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onConfirm={handleBookAppointment}
      />
    </div>
  );
}
