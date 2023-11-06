// npm dependencies
import { format, formatDistance, parseISO } from 'date-fns'

/**
 * A composable for formatting dates.
 *
 * @returns {object}
 */
export const useDateFormatter = () => {
  const formatDate = (date: Date | string, format_str = 'dd MMMM yyyy') => {
    try {
      return format(date instanceof Date ? date : parseISO(date), format_str)
    } catch (err) {
      console.error(err)
    }
  }

  const formatDateTime = (date: Date | string) => {
    try {
      return format(date instanceof Date ? date : parseISO(date), 'd MMM y, hh:mm a')
    } catch (err) {
      console.error(err)
    }
  }

  const humanReadable = (str: string, placeholder: string) => {
    try {
      const today = new Date()
      return formatDistance(parseISO(str), today, {
        addSuffix: true
      })
    } catch (err) {
      console.error(err)
      return placeholder
    }
  }

  const humanReadableTimeString = (seconds: number, placeholder: string) => {
    try {
      const hours = Math.floor((seconds * 1000) / 60000 / 60)
      const minutes = Math.floor(((seconds * 1000) % 3.6e6) / 60000)
      const _seconds = parseFloat((((seconds * 1000) % 60000) / 1000).toFixed(0))

      let str = ''

      if (hours > 0) {
        str += `${hours} hr${hours > 1 ? 's' : ''} `
      }

      if (minutes > 0) {
        str += `${('00' + minutes).slice(-2)} min${minutes > 1 ? 's' : ''} `
      }

      str += `${('00' + _seconds).slice(-2)} sec${_seconds > 1 ? 's' : ''}`

      return str
    } catch (err) {
      console.error(err)
      return placeholder
    }
  }

  return {
    formatDate,
    formatDateTime,
    humanReadable,
    humanReadableTimeString
  }
}
