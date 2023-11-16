import { authStore } from '@/stores/auth'
import useFloat from '../useFloat'

export default function useFile() {
  function getHumanReadableFileSize(bytes: number) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    if (bytes == 0) return '0 Byte'

    const i = useFloat().customParseFloat(Math.floor(Math.log(bytes) / Math.log(1024)))

    return Math.round(bytes / Math.pow(1024, i)) + ' ' + sizes[i]
  }

  function getHumanReadableDuration(seconds: number) {
    // TIP: to find current time in milliseconds, use:
    // var  current_time_milliseconds = new Date().getTime();
    const milliseconds = seconds * 1000

    function numberEnding(_number: number) {
      return _number > 1 ? 's' : ''
    }

    let temp = Math.floor(milliseconds / 1000)
    const years = Math.floor(temp / 31536000)
    if (years) {
      return years + ' year' + numberEnding(years)
    }
    //TODO: Months! Maybe weeks?
    const days = Math.floor((temp %= 31536000) / 86400)
    if (days) {
      return days + ' day' + numberEnding(days)
    }
    const hours = Math.floor((temp %= 86400) / 3600)
    if (hours) {
      return hours + ' hour' + numberEnding(hours)
    }
    const minutes = Math.floor((temp %= 3600) / 60)
    if (minutes) {
      return minutes + ' minute' + numberEnding(minutes)
    }
    const _seconds = temp % 60
    if (_seconds) {
      return _seconds + ' second' + numberEnding(_seconds)
    }
    return 'less than a second' //'just now' //or other string you like;
  }

  return {
    getHumanReadableFileSize,
    getHumanReadableDuration,
  }
}
