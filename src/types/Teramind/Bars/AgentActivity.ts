type Lines = {
  length: number,
}

type Snapshot = {
  agent: number,
  periodEnd: number,
  periodStart: number
}


type Agent = {
  agent_id: number,
  name: string,
  email: string,
  file: number,
  lines: Lines,
  snapshot: Snapshot,
  timestamp_ex: number,
}

export type { Lines, Agent, Snapshot }