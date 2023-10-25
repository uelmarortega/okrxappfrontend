import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const sessionAttendanceStore = defineStore('session_attendance', () => {
  const crud = useCrud({
    resource: {
      identifier: 'session_attendance_id',
      path: 'session_attendances'
    }
  })

  return {
    ...crud,
  }
})
