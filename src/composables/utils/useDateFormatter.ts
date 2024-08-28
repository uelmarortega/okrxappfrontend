// npm dependencies
import { format, formatDistance, parseISO, isToday, isYesterday } from 'date-fns'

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

  //purposely used in 1:1 meeting room history based from milli (apply to others if possible)
  const humanReadableTimeStringV2 = (milliseconds: number, errorMessage: string = "--"): string => {
    try {
      if (isNaN(milliseconds) || milliseconds < 0) {
        throw new Error(errorMessage);
      }

      const seconds = Math.floor(milliseconds / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);

      const remainingSeconds = seconds % 60;
      const remainingMinutes = minutes % 60;

      const hoursString = hours > 0 ? hours + " hour" + (hours !== 1 ? "s" : "") + ", " : "";
      const minutesString = remainingMinutes > 0 ? remainingMinutes + " minute" + (remainingMinutes !== 1 ? "s" : "") : "";
      const secondsString = remainingSeconds + " second" + (remainingSeconds !== 1 ? "s" : "");

      return hoursString + minutesString ? hoursString + minutesString : secondsString;
    } catch (error) {
      return errorMessage;
    }
  }


  const convertSecondsToHours = (seconds: number, errorMessage: string = "--"): string => {

    //sample format if more than hr = 40 hrs
    // if less than hr then 40 mns
    try {
      if (isNaN(seconds) || seconds < 0) {
        throw new Error(errorMessage);
      }

      const totalMinutes = Math.floor(seconds / 60);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      if (hours > 0) {
        return `${hours} hr${hours > 1 ? 's' : ''}`;
      } else {
        return `${minutes} min${minutes > 1 ? 's' : ''}`;
      }
    } catch (error) {
      return errorMessage;
    }
  };



  const convertSecondsToHoursWithMinutes = (seconds: number, errorMessage: string = "--"): string => {
    //sample format 40:43 
    try {
      if (isNaN(seconds) || seconds < 0) {
        throw new Error(errorMessage);
      }

      const totalMinutes = Math.floor(seconds / 60);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${hours}:${minutes.toString().padStart(2, '0')}`;
    } catch (error) {
      return errorMessage;
    }
  };

  const convertSecondsToHoursWithMinutesOnly = (seconds: number, errorMessage: string = "--"): string => {
    //sample format 1hrs 40mns
    try {
      if (isNaN(seconds) || seconds < 0) {
        throw new Error(errorMessage);
      }

      const totalMinutes = Math.floor(seconds / 60);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      if (hours > 0) {
        return `${hours} hr${hours > 1 ? 's' : ''} ${minutes} min${minutes > 1 ? 's' : ''}`;
      } else {
        return `${minutes} min${minutes > 1 ? 's' : ''}`;
      }
    } catch (error) {
      return errorMessage;
    }
  };

  const convertTimestampToReadableDate = (
    timestamp: number,
    errorMessage: string = "--"
  ): string => {

    // sample format if yesterday or today = Yesterday, 11:45 am
    // sample format if other day = Tuesday, March 7th, 2023, 11:45 am
    try {
      if (isNaN(timestamp) || timestamp < 0) {
        throw new Error(errorMessage);
      }

      const date = new Date(timestamp * 1000); // Convert to milliseconds

      if (isToday(date)) {
        return `Today, ${format(date, 'h:mm a')}`;
      } else if (isYesterday(date)) {
        return `Yesterday, ${format(date, 'h:mm a')}`;
      } else {
        return format(date, 'EEEE, MMMM do, yyyy, h:mm a');
      }
    } catch (error) {
      return errorMessage;
    }
  };


  const convertSecondsToMinutes = (seconds: number, errorMessage: string = "--"): string => {
    // sample format 1:41 or 0:41
    try {
      if (isNaN(seconds) || seconds < 0) {
        return errorMessage;
      }

      const roundedSeconds = Math.round(seconds); // Round to the nearest second
      const minutes = Math.floor(roundedSeconds / 60);
      const remainingSeconds = roundedSeconds % 60;

      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    } catch (error) {
      return errorMessage;
    }
  };


  const formatUnixTimestamp = (timestamp: number, dateFormat: string = 'h:mm a', errorMessage: string = "--"): string => {
    try {
      return format(new Date(timestamp * 1000), dateFormat);
    } catch (error) {
      return errorMessage;
    }
  };

  return {
    formatDate,
    formatDateTime,
    humanReadable,
    humanReadableTimeString,
    humanReadableTimeStringV2,
    convertSecondsToHours,
    convertSecondsToHoursWithMinutes,
    convertSecondsToHoursWithMinutesOnly,
    formatUnixTimestamp,
    convertTimestampToReadableDate,
    convertSecondsToMinutes,
  }
}
