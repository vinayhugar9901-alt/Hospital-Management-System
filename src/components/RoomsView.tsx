import React, { useMemo, useState } from 'react';
import { RoomCategory, RoomRecord } from '../data/hospitalData';

interface RoomsViewProps {
  rooms: RoomRecord[];
  availableRooms: number;
  totalRooms: number;
  occupancyPercent: number;
  availableGeneralRooms: number;
  availableIcuRooms: number;
  onToggleRoom: (roomId: string) => void;
}

export const RoomsView: React.FC<RoomsViewProps> = ({
  rooms,
  availableRooms,
  totalRooms,
  occupancyPercent,
  availableGeneralRooms,
  availableIcuRooms,
  onToggleRoom,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | RoomCategory>('All');

  const filtered = useMemo(() => {
    if (categoryFilter === 'All') return rooms;
    return rooms.filter((r) => r.category === categoryFilter);
  }, [rooms, categoryFilter]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-md text-light-on-surface-variant">
              Hospital capacity overview
            </span>
            <p className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums">
              {availableRooms} / {totalRooms} beds available
            </p>
          </div>
          <div className="text-right">
            <span className="font-body text-body-md text-light-secondary tabular-nums font-medium">
              {occupancyPercent}% occupied
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {availableGeneralRooms} General Ward · {availableIcuRooms} ICU beds ready
            </p>
          </div>
        </div>
        <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
          <div
            className="h-2.5 rounded-full bg-light-primary transition-all duration-surface-enter"
            style={{ width: `${occupancyPercent}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-1 p-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
          {(['All', 'General Ward', 'ICU', 'OPD'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCategoryFilter(tab)}
              className={`px-3 py-1 rounded-sm font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === tab
                  ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="font-body text-body-sm text-light-on-surface-variant">
          Click any room card to toggle turnover status
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
        {filtered.map((room) => {
          const isAvailable = room.state === 'available';
          return (
            <div
              key={room.id}
              role="button"
              tabIndex={0}
              onClick={() => onToggleRoom(room.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onToggleRoom(room.id);
                }
              }}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md flex flex-col justify-between gap-gutter-sm cursor-pointer hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {room.name}
                </h3>
                <span
                  className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                    isAvailable
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {isAvailable ? 'Available' : 'Occupied'}
                </span>
              </header>
              <div className="flex flex-col gap-1">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {room.ward}
                </p>
                <p className="font-body text-body-sm text-light-on-surface">
                  {isAvailable
                    ? 'Sanitized · Ready for intake'
                    : room.patientName
                    ? `Assigned: ${room.patientName}`
                    : 'Currently occupied'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
