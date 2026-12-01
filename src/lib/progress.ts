export interface Progress {
  done: number;
  total: number;
}

export const countProgress = <T>(items: T[], isDone: (item: T) => boolean): Progress => ({
  done: items.filter(isDone).length,
  total: items.length,
});

export const groupBy = <T>(items: T[], keyOf: (item: T) => string): Map<string, T[]> => {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = keyOf(item);
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return groups;
};
