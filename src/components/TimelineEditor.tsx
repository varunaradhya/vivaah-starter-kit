import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';

interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}

interface TimelineEditorProps {
  invitationId: string;
  initialEvents: unknown[];
}

function normalizeEvents(value: unknown[]): EventItem[] {
  return value.flatMap((entry, index) => {
    if (typeof entry === 'string' && entry.trim()) {
      return [{ id: `saved-${index}`, title: entry, date: '', time: '', venue: '', description: '' }];
    }
    if (!entry || typeof entry !== 'object') return [];
    const event = entry as Partial<EventItem> & { name?: string };
    const title = typeof event.title === 'string' ? event.title : event.name;
    if (!title?.trim()) return [];
    return [{
      id: typeof event.id === 'string' ? event.id : `saved-${index}`,
      title,
      date: typeof event.date === 'string' ? event.date : '',
      time: typeof event.time === 'string' ? event.time : '',
      venue: typeof event.venue === 'string' ? event.venue : '',
      description: typeof event.description === 'string' ? event.description : '',
    }];
  });
}

export default function TimelineEditor({ invitationId, initialEvents }: TimelineEditorProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [newEvent, setNewEvent] = useState<Omit<EventItem, 'id'>>({ title: '', date: '', time: '', venue: '', description: '' });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => setEvents(normalizeEvents(initialEvents)), [initialEvents]);

  const persist = async (nextEvents: EventItem[]) => {
    const timeline = nextEvents.map(({ id: _id, ...event }) => event);
    const res = await fetch('/api/invitations', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: invitationId, updates: { timeline } }),
    });
    if (!res.ok) {
      const result = await res.json().catch(() => ({}));
      throw new Error(result.error || 'Failed to save timeline');
    }
  };

  const addEvent = async () => {
    if (!newEvent.title.trim()) { setError('Event title is required'); return; }
    setSaving(true);
    setError(null);
    const next = [...events, { id: crypto.randomUUID(), ...newEvent }];
    try {
      await persist(next);
      setEvents(next);
      setNewEvent({ title: '', date: '', time: '', venue: '', description: '' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save event');
    } finally { setSaving(false); }
  };

  const removeEvent = async (id: string) => {
    setSaving(true);
    setError(null);
    const next = events.filter((event) => event.id !== id);
    try { await persist(next); setEvents(next); }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not remove event'); }
    finally { setSaving(false); }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">Celebration Timeline</h3>
      {events.map((ev) => (
        <div key={ev.id} className="mb-4 flex items-start border-b pb-2">
          <div className="flex-1">
            <p className="font-medium">{ev.title}</p>
            {(ev.date || ev.time) && <p className="text-sm text-[#75645c]">{ev.date} {ev.time && `| ${ev.time}`}</p>}
            {ev.venue && <p className="text-sm">{ev.venue}</p>}
            {ev.description && <p className="text-sm italic">{ev.description}</p>}
          </div>
          <button type="button" onClick={() => removeEvent(ev.id)} disabled={saving} aria-label={`Remove ${ev.title}`} className="text-rose hover:text-rose-600"><X size={18} /></button>
        </div>
      ))}
      <div className="mt-4 rounded border border-[#d9c6ad] p-4">
        <label className="block text-sm mb-1">Event title</label>
        <input className="w-full rounded border p-2 mb-2 focus:outline-primary" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} placeholder="e.g., Haldi ceremony" />
        <div className="grid md:grid-cols-2 gap-2">
          <div><label className="block text-sm mb-1">Date</label><input type="date" className="w-full rounded border p-2 focus:outline-primary" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} /></div>
          <div><label className="block text-sm mb-1">Time</label><input type="time" className="w-full rounded border p-2 focus:outline-primary" value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })} /></div>
        </div>
        <label className="block text-sm mt-2 mb-1">Venue</label>
        <input className="w-full rounded border p-2 mb-2 focus:outline-primary" value={newEvent.venue} onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })} placeholder="e.g., Family Hall, City" />
        <label className="block text-sm mb-1">Description (optional)</label>
        <textarea className="w-full rounded border p-2 focus:outline-primary" rows={2} value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        <button type="button" onClick={addEvent} disabled={saving} className="mt-3 inline-flex items-center rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose disabled:opacity-50">{saving ? 'Saving…' : 'Add event'}<Plus className="ml-2" size={16} /></button>
      </div>
    </section>
  );
}
