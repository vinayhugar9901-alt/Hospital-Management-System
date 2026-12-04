import React, { useMemo, useState } from 'react';
import { PatientCareType, PatientRecord } from '../data/hospitalData';

interface PatientsViewProps {
  patients: PatientRecord[];
  totalPatientsCount: number;
  outpatientCount: number;
  inpatientCount: number;
  admittedToday: number;
  doctors: string[];
  onAddPatient: (patient: Omit<PatientRecord, 'id' | 'mrn' | 'admittedDate'>) => void;
  onUpdatePatientStatus: (id: string, status: PatientRecord['status']) => void;
}

export const PatientsView: React.FC<PatientsViewProps> = ({
  patients,
  totalPatientsCount,
  outpatientCount,
  inpatientCount,
  admittedToday,
  doctors,
  onAddPatient,
  onUpdatePatientStatus,
}) => {
  const [search, setSearch] = useState('');
  const [careFilter, setCareFilter] = useState<'All' | PatientCareType>('All');
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [age, setAge] = useState('34');
  const [gender, setGender] = useState<PatientRecord['gender']>('Female');
  const [careType, setCareType] = useState<PatientCareType>('Outpatient');
  const [department, setDepartment] = useState('Cardiology');
  const [attendingDoctor, setAttendingDoctor] = useState(doctors[0] ?? 'Dr. Priya Nair');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return patients.filter((p) => {
      if (careFilter !== 'All' && p.careType !== careFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.mrn.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.attendingDoctor.toLowerCase().includes(q)
      );
    });
  }, [patients, search, careFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddPatient({
      name: name.trim(),
      age: Math.max(0, Number(age) || 30),
      gender,
      careType,
      department,
      attendingDoctor,
      room: careType === 'Inpatient' ? 'Room 302' : undefined,
      status: careType === 'Inpatient' ? 'Observation' : 'Active',
    });
    setName('');
    setShowForm(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Registered patients
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {totalPatientsCount.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-success tabular-nums">
            +{admittedToday} admitted today
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Outpatient care
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {outpatientCount.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            OPD consultations &amp; follow-ups
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Inpatient care
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {inpatientCount.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Wards &amp; critical care beds
          </span>
        </div>
      </div>

      {/* Controls */}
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
                aria-label="Search patients"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search MRN, patient, or doctor..."
                className="w-full pl-9 pr-3 py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
              {(['All', 'Outpatient', 'Inpatient'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCareFilter(tab)}
                  className={`px-3 py-1 rounded-sm font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    careFilter === tab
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
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container-high text-light-on-surface font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {showForm ? 'close' : 'person_add'}
            </span>
            <span>{showForm ? 'Cancel' : 'Register patient'}</span>
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="p-gutter-lg border-b border-light-outline-variant bg-light-surface-container-low grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-gutter-md items-end"
          >
            <div className="lg:col-span-2 flex flex-col gap-1">
              <label className="font-label text-label-sm text-light-on-surface-variant">
                Patient full name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Deshmukh"
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label text-label-sm text-light-on-surface-variant">
                Age
              </label>
              <input
                type="number"
                min={0}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label text-label-sm text-light-on-surface-variant">
                Care type
              </label>
              <select
                value={careType}
                onChange={(e) => setCareType(e.target.value as PatientCareType)}
                className="px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="Outpatient">Outpatient</option>
                <option value="Inpatient">Inpatient</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label text-label-sm text-light-on-surface-variant">
                Department &amp; Gender
              </label>
              <div className="flex gap-2">
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-2 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option value="Cardiology">Cardiology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="General">General</option>
                  <option value="Pulmonology">Pulmonology</option>
                  <option value="Neurology">Neurology</option>
                </select>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as PatientRecord['gender'])}
                  className="px-2 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option value="Female">F</option>
                  <option value="Male">M</option>
                  <option value="Non-binary">NB</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label="Attending doctor"
                value={attendingDoctor}
                onChange={(e) => setAttendingDoctor(e.target.value)}
                className="sr-only"
              >
                {doctors.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full px-gutter-md py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Admit / Save
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  MRN
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Patient
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Care type
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Attending doctor
                </th>
                <th className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  Ward / Room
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
                    No patients found matching the current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {p.mrn}
                    </td>
                    <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-body text-body-md text-light-on-surface font-medium">
                          {p.name}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {p.age} yrs · {p.gender} · {p.department}
                        </span>
                      </div>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {p.careType}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {p.attendingDoctor}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface-variant whitespace-nowrap">
                      {p.room ?? 'OPD'}
                    </td>
                    <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                      <select
                        aria-label={`Status for ${p.name}`}
                        value={p.status}
                        onChange={(e) =>
                          onUpdatePatientStatus(p.id, e.target.value as PatientRecord['status'])
                        }
                        className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm border-0 cursor-pointer focus:outline-none ${
                          p.status === 'Active'
                            ? 'bg-success-container text-on-success-container'
                            : p.status === 'Observation'
                            ? 'bg-warning-container text-on-warning-container'
                            : 'bg-light-surface-variant text-light-on-surface-variant'
                        }`}
                      >
                        <option value="Active">Active</option>
                        <option value="Observation">Observation</option>
                        <option value="Discharged">Discharged</option>
                      </select>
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
