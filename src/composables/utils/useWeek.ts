export default function useTimezone() {
  const weekDays = [
      { value: 'Mo', label: 'M', full_label: 'Monday' },
      { value: 'Tu', label: 'T', full_label: 'Tuesday' },
      { value: 'We', label: 'W', full_label: 'Wednesday' },
      { value: 'Th', label: 'T', full_label: 'Thursday' },
      { value: 'Fr', label: 'F', full_label: 'Friday' },
      { value: 'Sa', label: 'S', full_label: 'Saturday' },
      { value: 'Su', label: 'S', full_label: 'Sunday' },
  ]

  return {
    weekDays
  }
}
