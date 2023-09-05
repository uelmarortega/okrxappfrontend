export default function useTaskStatuses() {
  const statuses: Array<string> = [
    'todo',
    'this-week',
    'today',
    'in-progress',
    'for-review',
    'done',
    'completed'
  ]

  return {
    statuses
  }
}
