import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface EventItem {
  id: string; // temporary client id
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}

interface TimelineEditorProps {
  invitationId: string;
}

export default function TimelineEditor({ invitationId }: TimelineEditorProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [newEvent, setNewEvent] = useState<Omit<EventItem, 'id'>>({
    title: '',
    date: '',
    time: '',
    venue: '',
    description: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const addEvent = async () => {
    if (!newEvent.title.trim()) {
      setError('Event title is required');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      // Persist to Supabase via PUT (append to timeline array)
      const res = await fetch('/api/invitations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: invitationId,
          updates: { timeline: [...events, { ...newEvent }] },
        }),
      });
      if (!res.ok) throw new Error('Failed to save timeline');
      // Optimistically update UI
      const clientId = Math.random().toString(36).substr(2, 9);
      setEvents((prev) => [...prev, { id: clientId, ...newEvent }]);
      setNewEvent({ title: '', date: '', time: '', venue: '', description: '' });
    } catch (e: any) {
      setError(e.message || 'Unexpected error');
    } finally {
      setSaving(false);
    }
  };

  const removeEvent = async (id: string) => {
    setSaving(true);
    setError(null);
    try {
      const filtered = events.filter((e) => e.id !== id);
      const res = await fetch('/api/invitations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: invitationId, updates: { timeline: filtered.map(({ id, ...rest }) => rest) } }),
      });
      if (!res.ok) throw new Error('Failed to update timeline');
      setEvents(filtered);
    } catch (e: any) {
      setError(e.message || 'Unexpected error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">Celebration Timeline</h3>
      {/* Existing events list */}
      {events.map((ev) => (
        <div key={ev.id} className="mb-4 flex items-start border-b pb-2">
          <div className="flex-1">
            <p className="font-medium">{ev.title}</p>
            <p className="text-sm text-[#75645c]">
              {ev.date} {ev.time && `| ${ev.time}`}
            </p>
            <p className="text-sm">{ev.venue}</p>
            {ev.description && <p className="text-sm italic">{ev.description}</p>}
          </div>
          <button
            type="button"
            onClick={() => removeEvent(ev.id)}
            disabled={saving}
            className="text-rose hover:text-rose-600"
          >
            <X size={18} />
          </button>
        </div>
      ))}

      {/* New event form */}
      <div className="mt-4 rounded border border-[#d9c6ad] p-4">
        <label className="block text-sm mb-1">Event title</label>
        <input
          className="w-full rounded border p-2 mb-2 focus:outline-primary"
          value={newEvent.title}
          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
          placeholder="e.g., Haldi ceremony"
        />
        <div className="grid md:grid-cols-2 gap-2">
          <div>
            <label className="block text-sm mb-1">Date</label>
            <input
              type="date"
              className="w-full rounded border p-2 focus:outline-primary"
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Time</label>
            <input
              type="time"
              className="w-full rounded border p-2 focus:outline-primary"
              value={newEvent.time}
              onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
            />
          </div>
        </div>
        <label className="block text-sm mt-2 mb-1">Venue</label>
        <input
          className="w-full rounded border p-2 mb-2 focus:outline-primary"
          value={newEvent.venue}
          onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
          placeholder="e.g., Family Hall, City"
        />
        <label className="block text-sm mb-1">Description (optional)</label>
        <textarea
          className="w-full rounded border p-2 focus:outline-primary"
          rows={2}
          value={newEvent.description}
          onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        <button
          type="button"
          onClick={addEvent}
          disabled={saving}
          className="mt-3 inline-flex items-center rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Add event'}
          <Plus className="ml-2" size={16} />
        </button>
      </div>
    </section>
  );
}
