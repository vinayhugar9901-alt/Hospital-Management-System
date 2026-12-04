export type ModuleId =
  | 'dashboard'
  | 'patients'
  | 'doctors'
  | 'appointments'
  | 'tokens'
  | 'rooms'
  | 'billing';

export type AppointmentStatus =
  | 'Consulting'
  | 'Arrived'
  | 'Waiting'
  | 'Scheduled'
  | 'Completed';

export interface AppointmentRecord {
  id: string;
  time: string;
  sortMinutes: number;
  patient: string;
  doctor: string;
  department: string;
  status: AppointmentStatus;
  room: string;
  notes?: string;
}

export type InvoiceStatus = 'Pending' | 'Paid' | 'Overdue';

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  patient: string;
  department: string;
  date: string;
  status: InvoiceStatus;
  amount: number;
}

export interface TokenItem {
  code: string;
  patient: string;
  meta: string;
  dept: string;
  doctor: string;
  room: string;
  issuedAt: string;
}

export type RoomState = 'available' | 'occupied';
export type RoomCategory = 'General Ward' | 'ICU' | 'OPD';

export interface RoomRecord {
  id: string;
  name: string;
  ward: string;
  category: RoomCategory;
  state: RoomState;
  patientName?: string;
  featuredOnDashboard?: boolean;
}

export type PatientCareType = 'Outpatient' | 'Inpatient';

export interface PatientRecord {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: 'Female' | 'Male' | 'Non-binary';
  careType: PatientCareType;
  department: string;
  attendingDoctor: string;
  room?: string;
  admittedDate: string;
  status: 'Active' | 'Discharged' | 'Observation';
}

export type DoctorDutyStatus = 'On Duty' | 'On Call' | 'Off Shift';

export interface DoctorRecord {
  id: string;
  name: string;
  department: string;
  specialty: string;
  room: string;
  dutyStatus: DoctorDutyStatus;
  activePatients: number;
  shift: string;
}

export const INITIAL_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'apt-1',
    time: '09:30 AM',
    sortMinutes: 9 * 60 + 30,
    patient: 'Ananya Sharma',
    doctor: 'Dr. Priya Nair',
    department: 'Cardiology',
    status: 'Consulting',
    room: 'Room 204-A',
    notes: 'Follow-up ECG review and blood pressure titration',
  },
  {
    id: 'apt-2',
    time: '10:00 AM',
    sortMinutes: 10 * 60,
    patient: 'Vikram Patel',
    doctor: 'Dr. Marcus Chen',
    department: 'Orthopedics',
    status: 'Arrived',
    room: 'Room 108-B',
    notes: 'Post-op knee brace evaluation',
  },
  {
    id: 'apt-3',
    time: '10:15 AM',
    sortMinutes: 10 * 60 + 15,
    patient: 'Elena Rostova',
    doctor: 'Dr. Priya Nair',
    department: 'Cardiology',
    status: 'Waiting',
    room: 'Room 204-A',
    notes: 'Echocardiogram consultation',
  },
  {
    id: 'apt-4',
    time: '10:45 AM',
    sortMinutes: 10 * 60 + 45,
    patient: 'David Kim',
    doctor: 'Dr. Sarah Alverez',
    department: 'General',
    status: 'Scheduled',
    room: 'Room 102-A',
    notes: 'Annual metabolic panel consultation',
  },
  {
    id: 'apt-5',
    time: '11:15 AM',
    sortMinutes: 11 * 60 + 15,
    patient: 'Meera Kapoor',
    doctor: 'Dr. Marcus Chen',
    department: 'Orthopedics',
    status: 'Scheduled',
    room: 'Room 108-B',
    notes: 'Shoulder mobility physical assessment',
  },
  {
    id: 'apt-6',
    time: '11:45 AM',
    sortMinutes: 11 * 60 + 45,
    patient: 'Rohan Verma',
    doctor: 'Dr. Aravind Rao',
    department: 'Pulmonology',
    status: 'Scheduled',
    room: 'Room 210-C',
    notes: 'Spirometry follow-up',
  },
  {
    id: 'apt-7',
    time: '08:45 AM',
    sortMinutes: 8 * 60 + 45,
    patient: 'Sarah Jenkins',
    doctor: 'Dr. Sarah Alverez',
    department: 'General',
    status: 'Completed',
    room: 'Room 102-A',
    notes: 'Routine wellness exam completed',
  },
  {
    id: 'apt-8',
    time: '09:00 AM',
    sortMinutes: 9 * 60,
    patient: 'Kabir Mehta',
    doctor: 'Dr. Elena Brooks',
    department: 'Neurology',
    status: 'Completed',
    room: 'Room 305-A',
    notes: 'Migraine prophylaxis review',
  },
];

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'inv-8821',
    invoiceNumber: '#INV-8821',
    patient: 'Rohan Verma',
    department: 'Pulmonology',
    date: 'Dec 4, 2026',
    status: 'Pending',
    amount: 1240.0,
  },
  {
    id: 'inv-8820',
    invoiceNumber: '#INV-8820',
    patient: 'Sarah Jenkins',
    department: 'General Medicine',
    date: 'Dec 4, 2026',
    status: 'Paid',
    amount: 420.0,
  },
  {
    id: 'inv-8819',
    invoiceNumber: '#INV-8819',
    patient: 'Kabir Mehta',
    department: 'Neurology',
    date: 'Dec 2, 2026',
    status: 'Overdue',
    amount: 2890.0,
  },
  {
    id: 'inv-8818',
    invoiceNumber: '#INV-8818',
    patient: 'Nikhil Deshmukh',
    department: 'Orthopedics',
    date: 'Dec 3, 2026',
    status: 'Pending',
    amount: 1950.0,
  },
  {
    id: 'inv-8817',
    invoiceNumber: '#INV-8817',
    patient: 'Claire Beaumont',
    department: 'Cardiology',
    date: 'Dec 1, 2026',
    status: 'Overdue',
    amount: 3420.0,
  },
  {
    id: 'inv-8816',
    invoiceNumber: '#INV-8816',
    patient: 'Omar Farooq',
    department: 'Critical Care',
    date: 'Dec 3, 2026',
    status: 'Pending',
    amount: 5320.0,
  },
];

export const INITIAL_CURRENT_TOKEN: TokenItem = {
  code: '#T-042',
  patient: 'Ananya Sharma',
  meta: 'Cardiology OPD · Dr. Priya Nair · Room 204-A',
  dept: 'Cardiology',
  doctor: 'Dr. Priya Nair',
  room: 'Room 204-A',
  issuedAt: '09:12 AM',
};

export const INITIAL_TOKEN_QUEUE: TokenItem[] = [
  {
    code: '#T-043',
    patient: 'Vikram Patel',
    meta: 'Orthopedics OPD · Dr. Marcus Chen · Room 108-B',
    dept: 'Orthopedics',
    doctor: 'Dr. Marcus Chen',
    room: 'Room 108-B',
    issuedAt: '09:28 AM',
  },
  {
    code: '#T-044',
    patient: 'Elena Rostova',
    meta: 'Cardiology OPD · Dr. Priya Nair · Room 204-A',
    dept: 'Cardiology',
    doctor: 'Dr. Priya Nair',
    room: 'Room 204-A',
    issuedAt: '09:40 AM',
  },
  {
    code: '#T-045',
    patient: 'David Kim',
    meta: 'General Medicine · Dr. Sarah Alverez · Room 102-A',
    dept: 'General',
    doctor: 'Dr. Sarah Alverez',
    room: 'Room 102-A',
    issuedAt: '09:55 AM',
  },
  {
    code: '#T-046',
    patient: 'Meera Kapoor',
    meta: 'Orthopedics OPD · Dr. Marcus Chen · Room 108-B',
    dept: 'Orthopedics',
    doctor: 'Dr. Marcus Chen',
    room: 'Room 108-B',
    issuedAt: '10:08 AM',
  },
  {
    code: '#T-047',
    patient: 'Rohan Verma',
    meta: 'Pulmonology OPD · Dr. Aravind Rao · Room 210-C',
    dept: 'Pulmonology',
    doctor: 'Dr. Aravind Rao',
    room: 'Room 210-C',
    issuedAt: '10:19 AM',
  },
  {
    code: '#T-048',
    patient: 'Sonia Alvarez',
    meta: 'General Medicine · Dr. Sarah Alverez · Room 102-A',
    dept: 'General',
    doctor: 'Dr. Sarah Alverez',
    room: 'Room 102-A',
    issuedAt: '10:25 AM',
  },
  {
    code: '#T-049',
    patient: 'Harish Iyer',
    meta: 'Neurology OPD · Dr. Elena Brooks · Room 305-A',
    dept: 'Neurology',
    doctor: 'Dr. Elena Brooks',
    room: 'Room 305-A',
    issuedAt: '10:34 AM',
  },
  {
    code: '#T-050',
    patient: 'Hannah Lindqvist',
    meta: 'Cardiology OPD · Dr. Priya Nair · Room 204-A',
    dept: 'Cardiology',
    doctor: 'Dr. Priya Nair',
    room: 'Room 204-A',
    issuedAt: '10:42 AM',
  },
];

export const INITIAL_ROOMS: RoomRecord[] = [
  {
    id: 'room-302',
    name: 'Room 302',
    ward: 'Ward 3B · General',
    category: 'General Ward',
    state: 'available',
    featuredOnDashboard: true,
  },
  {
    id: 'room-304',
    name: 'Room 304',
    ward: 'Ward 3B · Post-Op',
    category: 'General Ward',
    state: 'occupied',
    patientName: 'Nikhil Deshmukh',
    featuredOnDashboard: true,
  },
  {
    id: 'room-icu-02',
    name: 'ICU-02',
    ward: 'Critical Care Unit',
    category: 'ICU',
    state: 'available',
    featuredOnDashboard: true,
  },
  {
    id: 'room-opd-204',
    name: 'OPD 204',
    ward: 'Cardiology OPD',
    category: 'OPD',
    state: 'occupied',
    patientName: 'Ananya Sharma',
    featuredOnDashboard: true,
  },
  {
    id: 'room-301',
    name: 'Room 301',
    ward: 'Ward 3B · General',
    category: 'General Ward',
    state: 'available',
  },
  {
    id: 'room-303',
    name: 'Room 303',
    ward: 'Ward 3B · General',
    category: 'General Ward',
    state: 'occupied',
    patientName: 'Claire Beaumont',
  },
  {
    id: 'room-icu-01',
    name: 'ICU-01',
    ward: 'Critical Care Unit',
    category: 'ICU',
    state: 'occupied',
    patientName: 'Omar Farooq',
  },
  {
    id: 'room-icu-04',
    name: 'ICU-04',
    ward: 'Critical Care Unit',
    category: 'ICU',
    state: 'available',
  },
  {
    id: 'room-401',
    name: 'Room 401',
    ward: 'Ward 4A · Orthopedics',
    category: 'General Ward',
    state: 'available',
  },
  {
    id: 'room-402',
    name: 'Room 402',
    ward: 'Ward 4A · Orthopedics',
    category: 'General Ward',
    state: 'occupied',
    patientName: 'Lakshmi Menon',
  },
  {
    id: 'room-opd-108',
    name: 'OPD 108',
    ward: 'Orthopedics OPD',
    category: 'OPD',
    state: 'available',
  },
  {
    id: 'room-opd-102',
    name: 'OPD 102',
    ward: 'General Medicine OPD',
    category: 'OPD',
    state: 'available',
  },
];

export const INITIAL_PATIENTS: PatientRecord[] = [
  {
    id: 'pat-1',
    mrn: 'MGC-40912',
    name: 'Ananya Sharma',
    age: 42,
    gender: 'Female',
    careType: 'Outpatient',
    department: 'Cardiology',
    attendingDoctor: 'Dr. Priya Nair',
    room: 'OPD 204',
    admittedDate: 'Dec 4, 2026',
    status: 'Active',
  },
  {
    id: 'pat-2',
    mrn: 'MGC-40908',
    name: 'Vikram Patel',
    age: 35,
    gender: 'Male',
    careType: 'Outpatient',
    department: 'Orthopedics',
    attendingDoctor: 'Dr. Marcus Chen',
    room: 'OPD 108',
    admittedDate: 'Dec 4, 2026',
    status: 'Active',
  },
  {
    id: 'pat-3',
    mrn: 'MGC-40874',
    name: 'Nikhil Deshmukh',
    age: 58,
    gender: 'Male',
    careType: 'Inpatient',
    department: 'Orthopedics',
    attendingDoctor: 'Dr. Marcus Chen',
    room: 'Room 304',
    admittedDate: 'Dec 2, 2026',
    status: 'Observation',
  },
  {
    id: 'pat-4',
    mrn: 'MGC-40891',
    name: 'Omar Farooq',
    age: 64,
    gender: 'Male',
    careType: 'Inpatient',
    department: 'Critical Care',
    attendingDoctor: 'Dr. Priya Nair',
    room: 'ICU-01',
    admittedDate: 'Dec 1, 2026',
    status: 'Active',
  },
  {
    id: 'pat-5',
    mrn: 'MGC-40915',
    name: 'Elena Rostova',
    age: 29,
    gender: 'Female',
    careType: 'Outpatient',
    department: 'Cardiology',
    attendingDoctor: 'Dr. Priya Nair',
    admittedDate: 'Dec 4, 2026',
    status: 'Active',
  },
  {
    id: 'pat-6',
    mrn: 'MGC-40863',
    name: 'Claire Beaumont',
    age: 51,
    gender: 'Female',
    careType: 'Inpatient',
    department: 'Cardiology',
    attendingDoctor: 'Dr. Priya Nair',
    room: 'Room 303',
    admittedDate: 'Nov 30, 2026',
    status: 'Observation',
  },
  {
    id: 'pat-7',
    mrn: 'MGC-40901',
    name: 'Sarah Jenkins',
    age: 38,
    gender: 'Female',
    careType: 'Outpatient',
    department: 'General',
    attendingDoctor: 'Dr. Sarah Alverez',
    admittedDate: 'Dec 4, 2026',
    status: 'Discharged',
  },
  {
    id: 'pat-8',
    mrn: 'MGC-40918',
    name: 'David Kim',
    age: 46,
    gender: 'Male',
    careType: 'Outpatient',
    department: 'General',
    attendingDoctor: 'Dr. Sarah Alverez',
    admittedDate: 'Dec 4, 2026',
    status: 'Active',
  },
];

export const INITIAL_DOCTORS: DoctorRecord[] = [
  {
    id: 'doc-1',
    name: 'Dr. Priya Nair',
    department: 'Cardiology',
    specialty: 'Interventional Cardiology',
    room: 'Room 204-A',
    dutyStatus: 'On Duty',
    activePatients: 7,
    shift: 'Shift A · 08:00 AM – 04:00 PM',
  },
  {
    id: 'doc-2',
    name: 'Dr. Marcus Chen',
    department: 'Orthopedics',
    specialty: 'Joint & Sports Surgery',
    room: 'Room 108-B',
    dutyStatus: 'On Duty',
    activePatients: 6,
    shift: 'Shift A · 08:00 AM – 04:00 PM',
  },
  {
    id: 'doc-3',
    name: 'Dr. Sarah Alverez',
    department: 'General',
    specialty: 'Internal & Family Medicine',
    room: 'Room 102-A',
    dutyStatus: 'On Duty',
    activePatients: 9,
    shift: 'Shift A · 08:00 AM – 04:00 PM',
  },
  {
    id: 'doc-4',
    name: 'Dr. Aravind Rao',
    department: 'Pulmonology',
    specialty: 'Respiratory & Sleep Medicine',
    room: 'Room 210-C',
    dutyStatus: 'On Duty',
    activePatients: 4,
    shift: 'Shift A · 08:00 AM – 04:00 PM',
  },
  {
    id: 'doc-5',
    name: 'Dr. Elena Brooks',
    department: 'Neurology',
    specialty: 'Clinical Neurophysiology',
    room: 'Room 305-A',
    dutyStatus: 'On Call',
    activePatients: 3,
    shift: 'On Call · 08:00 AM – 08:00 PM',
  },
  {
    id: 'doc-6',
    name: 'Dr. Tariq Al-Mansoor',
    department: 'Critical Care',
    specialty: 'Intensive Care & Trauma',
    room: 'ICU Station 1',
    dutyStatus: 'On Duty',
    activePatients: 5,
    shift: 'Shift A · 08:00 AM – 04:00 PM',
  },
  {
    id: 'doc-7',
    name: 'Dr. Hannah Cho',
    department: 'Pediatrics',
    specialty: 'Pediatric Primary Care',
    room: 'Room 114-A',
    dutyStatus: 'On Call',
    activePatients: 2,
    shift: 'On Call · 10:00 AM – 06:00 PM',
  },
  {
    id: 'doc-8',
    name: 'Dr. Julian Vance',
    department: 'Cardiology',
    specialty: 'Electrophysiology',
    room: 'Room 206-B',
    dutyStatus: 'Off Shift',
    activePatients: 0,
    shift: 'Shift B · 04:00 PM – 12:00 AM',
  },
];

export const BASE_METRICS = {
  totalPatients: 1284,
  admittedToday: 18,
  outpatientCount: 1192,
  inpatientCount: 92,
  totalRooms: 48,
  // Baseline non-featured rooms to preserve exact 14/48 (10 General Ward, 4 ICU) initial state
  baseAvailableGeneralOffset: 10 - 2, // 2 featured General/OPD available rooms (Room 302) -> wait let's calculate dynamically from full baseline!
  totalDoctors: 36,
  baseOnDutyDoctorsOffset: 28 - 5, // 5 sample doctors On Duty
  baseOnCallDoctorsOffset: 8 - 2, // 2 sample doctors On Call
  baseTotalAppointments: 64,
  baseCompletedAppointments: 19,
  basePendingBillsCount: 12,
  baseUnpaidAmount: 14820.0,
};
