import { useState } from 'react';
import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/appData';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function MyEventsScreen({ events, onBack, onInquire }) {
  // Default to April 2025 to match the Garden Gala & design reference
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(3); // 0-indexed: 3 = April
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showPast, setShowPast] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const pastEvents = events.filter((e) => e.status === 'past');

  // Build calendar grid (including leading days from prev month)
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, isCurrentMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const matchingEvent = events.find((e) => e.date === iso);
    cells.push({
      day: d,
      iso,
      isCurrentMonth: true,
      event: matchingEvent,
    });
  }
  while (cells.length < 35) {
    cells.push({
      day: cells.length - (firstDayOfMonth + daysInMonth) + 1,
      isCurrentMonth: false,
    });
  }

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  return (
    <div style={{ padding: '14px 18px 28px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={{
            background: 'none',
            border: 'none',
            padding: 6,
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
        >
          <ChevronLeft size={22} />
        </button>
        <h1 className="serif-title" style={{ fontSize: 22, margin: 0 }}>
          My Events
        </h1>
        <button
          type="button"
          onClick={onInquire}
          aria-label="New event inquiry"
          style={{
            background: 'none',
            border: 'none',
            padding: 4,
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
        >
          <CalendarPlus size={20} strokeWidth={1.8} />
        </button>
      </header>

      {/* Calendar Card */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: '14px 14px 16px',
          boxShadow: 'var(--shadow-soft)',
          border: '1px solid rgba(92,107,67,0.08)',
          marginBottom: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <button
            type="button"
            onClick={prevMonth}
            aria-label="Previous month"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <ChevronLeft size={18} color="#2D2A26" />
          </button>
          <h2 className="serif-title" style={{ fontSize: 20, margin: 0 }}>
            {MONTHS[month]} {year}
          </h2>
          <button
            type="button"
            onClick={nextMonth}
            aria-label="Next month"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <ChevronRight size={18} color="#2D2A26" />
          </button>
        </div>

        {/* Weekday headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            textAlign: 'center',
            fontSize: 11,
            color: 'var(--text-muted)',
            marginBottom: 8,
            fontWeight: 500,
          }}
        >
          {WEEKDAYS.map((w) => (
            <div key={w}>{w}</div>
          ))}
        </div>

        {/* Days */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            rowGap: 6,
            textAlign: 'center',
          }}
        >
          {cells.map((cell, idx) => {
            const hasEvent = Boolean(cell.event);
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <button
                  type="button"
                  disabled={!hasEvent}
                  onClick={() => hasEvent && setSelectedEvent(cell.event)}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: hasEvent ? 'var(--olive)' : 'transparent',
                    color: hasEvent
                      ? '#FFFFFF'
                      : cell.isCurrentMonth
                        ? 'var(--text-primary)'
                        : 'var(--text-muted)',
                    fontSize: 13,
                    fontWeight: hasEvent ? 600 : 500,
                    cursor: hasEvent ? 'pointer' : 'default',
                    opacity: cell.isCurrentMonth ? 1 : 0.45,
                  }}
                >
                  {cell.day}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Event */}
      <section style={{ marginBottom: 16 }}>
        <h3 className="serif-title" style={{ fontSize: 19, margin: '0 0 10px' }}>
          Upcoming Event
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {upcomingEvents.map((evt) => (
            <div
              key={evt.id}
              onClick={() => setSelectedEvent(evt)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setSelectedEvent(evt);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: '#FFFFFF',
                borderRadius: 18,
                padding: 10,
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(92,107,67,0.08)',
                cursor: 'pointer',
              }}
            >
              <img
                src={evt.image}
                alt={evt.title}
                style={{
                  width: 82,
                  height: 66,
                  borderRadius: 12,
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    marginBottom: 2,
                  }}
                >
                  {evt.displayDate}
                </div>
                <div
                  className="serif-title"
                  style={{ fontSize: 19, lineHeight: 1.15 }}
                >
                  {evt.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  {evt.venue}
                </div>
              </div>
              <ChevronRight size={18} color="#9A9185" />
            </div>
          ))}
        </div>
      </section>

      {/* Past Events & Event Gallery Rows */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 18,
          overflow: 'hidden',
          boxShadow: 'var(--shadow-soft)',
          border: '1px solid rgba(92,107,67,0.08)',
        }}
      >
        <button
          type="button"
          onClick={() => setShowPast(true)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 16px',
            background: 'none',
            border: 'none',
            borderBottom: '1px solid rgba(92,107,67,0.1)',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <Clock size={18} color="#5C6B43" />
          <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
            Past Events
          </span>
          <ChevronRight size={18} color="#9A9185" />
        </button>

        <button
          type="button"
          onClick={() => setShowGallery(true)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 16px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <ImageIcon size={18} color="#5C6B43" />
          <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
            Event Gallery
          </span>
          <ChevronRight size={18} color="#9A9185" />
        </button>
      </div>

      {/* Selected Event Sheet */}
      {selectedEvent && (
        <div className="sheet-backdrop" onClick={() => setSelectedEvent(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="serif-title" style={{ fontSize: 24, margin: 0 }}>
                {selectedEvent.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 16, marginBottom: 12 }}
            />
            <p style={{ fontSize: 13, color: 'var(--olive)', fontWeight: 600, margin: '0 0 6px' }}>
              {selectedEvent.displayDate} • {selectedEvent.venue}
            </p>
            <p style={{ fontSize: 13.5, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              <strong>Package:</strong> {selectedEvent.packageTitle}
            </p>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 14px', lineHeight: 1.45 }}>
              {selectedEvent.notes}
            </p>
            <button
              type="button"
              className="btn-olive"
              onClick={() => {
                setSelectedEvent(null);
                onInquire();
              }}
              style={{ width: '100%', padding: '12px 18px', fontSize: 13.5 }}
            >
              Request Event Update
            </button>
          </div>
        </div>
      )}

      {/* Past Events Sheet */}
      {showPast && (
        <div className="sheet-backdrop" onClick={() => setShowPast(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 className="serif-title" style={{ fontSize: 24, margin: 0 }}>Past Events</h3>
              <button type="button" onClick={() => setShowPast(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            {pastEvents.map((evt) => (
              <div key={evt.id} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                <img src={evt.image} alt={evt.title} style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover' }} />
                <div>
                  <div className="serif-title" style={{ fontSize: 18 }}>{evt.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{evt.displayDate}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{evt.venue}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Event Gallery Sheet */}
      {showGallery && (
        <div className="sheet-backdrop" onClick={() => setShowGallery(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 className="serif-title" style={{ fontSize: 24, margin: 0 }}>Event Gallery</h3>
              <button type="button" onClick={() => setShowGallery(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {GALLERY_ITEMS.map((item) => (
                <div key={item.id} style={{ borderRadius: 14, overflow: 'hidden', background: '#FFFFFF', border: '1px solid var(--border-soft)' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: 110, objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: '7px 8px', fontSize: 11.5, fontWeight: 500 }}>{item.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
