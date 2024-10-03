import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const cannyStore = defineStore('canny', () => {
  const ssoToken = ref<string>('')

  // Function to fetch SSO token from your backend
  const fetchSSOToken = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/canny/token`)
      ssoToken.value = data.token
    } catch (error) {
      console.error('Error fetching Canny SSO token:', error)
    }
  }

  return {
    ssoToken,
    fetchSSOToken,
  }
})
