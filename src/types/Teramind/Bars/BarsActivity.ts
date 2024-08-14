type Entry = {
  c: string,
  s: number,
  e: number,
  v: number,
}

type ActivityBar = {
  entries: Entry[],
  start: number,
  cells: number,
}

type Bars = {
  activityBar: ActivityBar,
}

export type { Entry, ActivityBar, Bars }