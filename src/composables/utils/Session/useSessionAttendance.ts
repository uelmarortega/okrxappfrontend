// types
import { sessionAttendanceStore } from '@/stores/session/session_attendance'
import { userStore } from '@/stores/user';

export default function useSessionAttendance() {
  function getTranscriptionItems(session_id: number) {
    const session_attendances = sessionAttendanceStore().entries.filter(
      (i) => i.is_present && i.session_id === session_id
    )
    const transcriptions: Array<any> = [];

    // First, flatten and gather all segments with their associated timestamps
    session_attendances.forEach((attendance) => {
      attendance.transcription?.forEach((transcription) => {
        transcription.segments.forEach((segment: any) => {
          if (
            segment.text === '' ||
            segment.text === ' ...' ||
            segment.noSpeechProb > 0.9 ||
            parseFloat(segment.end) > parseFloat(transcription.duration)
          )
            return

          transcriptions.push({
            user_id: attendance.user_id,
            playback_timestamp:
              transcription.playback_timestamp == 'undefined'
                ? 'undefined'
                : transcription.playback_timestamp / 1000 + parseFloat(segment.start),
            timestamp: parseFloat(transcription.timestamp) + parseFloat(segment.start) * 1000,
            recording_duration_in_seconds: transcription.duration,
            ...segment // Keep original segment data for later processing
          })
        })
      })
    })

    // Sort the transcriptions by timestamp first
    transcriptions.sort((a, b) => a.timestamp - b.timestamp)

    return transcriptions
  }

  function getTranscriptionStr(session_id: number) {
    const transcription_items = getTranscriptionItems(session_id)
    let transcription_str = ''

    transcription_items.map((item) => {
      const user = userStore().entries.find(i => i.user_id == item.user_id)

      transcription_str += `${(user?.profile?.first_name || 'Participant')}: ${item.text} \n\n`
    })

    return transcription_str
  }

  return {
    getTranscriptionStr
  }
}
