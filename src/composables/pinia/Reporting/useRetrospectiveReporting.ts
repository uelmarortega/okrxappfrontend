import { ref } from 'vue'
import axios from 'axios'

export default function useRetrospectiveReporting() {
  //state
  const statisticNumbers = ref(null)
  const statisticCharts = ref(null)
  const previousStatisticNumbers = ref(null)
  const filterView = ref('all-time')

  // functions
  /**
     * Retrospective Statistic Numbers
     */
  function fetchRetroStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/statistics/numbers`, { params })
        .then((data: any) => {

          //assign numbers
          statisticNumbers.value = data.data

          //set chart data from stat data if set to all-time
          if (filterView.value === 'all-time') {
            // @ts-ignore
            statisticCharts.value = [{
              completed: data.data?.conducted_sessions_count,
              in_progress: data.data?.in_progress_sessions_count,
              missed: data.data?.missed_sessions_count,
              on_schedule: data.data?.on_schedule_sessions_count,
              session_date: "All Time",
            }];
          }

          resolve(data.data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
  * Previous Retrospective Statistic Numbers
  */
  function fetchPreviousRetroStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/statistics/numbers`, { params })
        .then((data: any) => {

          //assign numbers
          previousStatisticNumbers.value = data.data
          resolve(data.data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
  * Retrospective Statistic Charts
  */
  function fetchRetroStatisticCharts(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/statistics/chart`, { params })
        .then((data: any) => {

          //assign chart numbers for all-time
          statisticCharts.value = data.data
          resolve(data.data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  return {
    statisticNumbers,
    statisticCharts,
    previousStatisticNumbers,
    filterView,
    fetchRetroStatisticNumbers,
    fetchPreviousRetroStatisticNumbers,
    fetchRetroStatisticCharts,
  }
}
