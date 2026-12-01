// Test double for the slice of the Supabase client the sync layer uses.
// Two "phones" can share one FakeDatabase to simulate realtime collaboration.

interface EventRow {
  id: number;
  trip_id: string;
  client_event_id: string;
  action: unknown;
}

type Listener = (payload: { new: EventRow }) => void;

export class FakeDatabase {
  trip = { id: "trip-1", base: null as unknown, created_at: "2026-11-20" };
  events: EventRow[] = [];
  listeners = new Set<Listener>();
  online = true;

  insertEvent(row: Omit<EventRow, "id">): { code: string } | null {
    if (this.events.some((event) => event.client_event_id === row.client_event_id)) return { code: "23505" };
    const saved = { ...row, id: this.events.length + 1 };
    this.events.push(saved);
    this.listeners.forEach((listener) => listener({ new: saved }));
    return null;
  }
}

const offlineError = { code: "NETWORK", message: "offline" };

class Query {
  private filters: Array<(row: Record<string, unknown>) => boolean> = [];
  private updateValues: Record<string, unknown> | null = null;
  private max = Infinity;

  constructor(
    private db: FakeDatabase,
    private table: string,
  ) {}

  select() {
    return this;
  }
  order() {
    return this;
  }
  limit(count: number) {
    this.max = count;
    return this;
  }
  eq(column: string, value: unknown) {
    this.filters.push((row) => row[column] === value);
    return this;
  }
  gt(column: string, value: number) {
    this.filters.push((row) => (row[column] as number) > value);
    return this;
  }
  is(column: string, value: null) {
    this.filters.push((row) => row[column] === value);
    return this;
  }
  update(values: Record<string, unknown>) {
    this.updateValues = values;
    return this;
  }
  insert(row: Omit<EventRow, "id">) {
    const error = this.db.online ? this.db.insertEvent(row) : offlineError;
    return Promise.resolve({ data: null, error });
  }

  then<T>(resolve: (value: { data: unknown; error: unknown }) => T) {
    return Promise.resolve(resolve(this.run()));
  }

  private run(): { data: unknown; error: unknown } {
    if (!this.db.online) return { data: null, error: offlineError };
    const rows = (this.table === "trips" ? [this.db.trip] : this.db.events) as unknown as Record<string, unknown>[];
    const matched = rows.filter((row) => this.filters.every((filter) => filter(row)));
    if (this.updateValues) {
      matched.forEach((row) => Object.assign(row, this.updateValues));
      return { data: null, error: null };
    }
    return { data: matched.slice(0, this.max).map((row) => ({ ...row })), error: null };
  }
}

export const fakeClient = (db: FakeDatabase) => {
  const channel = {
    listener: null as Listener | null,
    on(_type: string, _filter: unknown, listener: Listener) {
      this.listener = listener;
      db.listeners.add(listener);
      return this;
    },
    subscribe(callback: (status: string) => void) {
      callback("SUBSCRIBED");
      return this;
    },
  };
  return {
    from: (table: string) => new Query(db, table),
    channel: () => channel,
    removeChannel: () => {
      if (channel.listener) db.listeners.delete(channel.listener);
      return Promise.resolve();
    },
  };
};
