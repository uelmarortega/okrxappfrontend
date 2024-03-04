import { findFlagUrlByNationality, findFlagUrlByCountryName, countries } from 'country-flags-svg'
import axios from 'axios'

export default function useMemberUtility() {
  const civilStatus: Array<any> = [
    { value: '--', name: '--' },
    { value: 'Single', name: 'Single' },
    { value: 'Married', name: 'Married' },
    { value: 'Widowed', name: 'Widowed' },
    { value: 'Divorced', name: 'Divorced' }
  ]

  const gender: Array<string> = ['Male', 'Female']

  const defaultCitizenship: string = 'Filipino'
  const defaultCountry: string = 'Philippines'

  const bloodType: Array<any> = [
    { value: '--', name: '--' },
    { value: 'A+', name: 'A+' },
    { value: 'A-', name: 'A-' },
    { value: 'B+', name: 'B+' },
    { value: 'AB+', name: 'AB+' },
    { value: 'AB-', name: 'AB-' },
    { value: 'O+', name: 'O+' },
    { value: 'O-', name: 'O-' },
    { value: 'Rh+', name: 'Rh+' },
    { value: 'Rh-', name: 'Rh-' }
  ]

  const addresses: any = {
    presentAddress: {
      street_address: '',
      municipality_city: '',
      state: '',
      region: '',
      country: 'Philippines',
      country_iso: 'PH',
      postal_code: ''
    },
    permanentAddress: {
      street_address: '',
      municipality_city: '',
      state: '',
      region: '',
      country: 'Philippines',
      country_iso: 'PH',
      postal_code: ''
    }
  }

  const workLocations: Array<any> = [
    { value: '--', name: '--' },
    { value: 'work from home (WFH)', name: 'Work from Home (WFH)' },
    { value: 'office', name: 'Office' },
    { value: 'hybrid', name: 'Hybrid' }
  ]

  const employmentCategories: Array<any> = [
    { value: '--', name: '--' },
    { value: 'probationary', name: 'Probationary' },
    { value: 'regular', name: 'Regular' },
    { value: 'temporary', name: 'Temporary' }
  ]

  const employmentStatuses: Array<any> = [
    { value: '--', name: '--' },
    { value: 'active', name: 'Active' },
    { value: 'recalled', name: 'Recalled' },
    { value: 'separated', name: 'Separated' },
    { value: 'maternity', name: 'Maternity' }
  ]

  const shiftSchedules: Array<any> = [
    { value: '--', name: '--' },
    { value: 'rws-shift-a', name: 'RWS - Shift A (default) (8:00 am - 5:00 pm)' },
    { value: 'cws-shift-a', name: 'CWS - Shift A (default) (7:00 am - 4:00 pm)' },
    { value: 'cws-shift-b', name: 'CWS - Shift B (6:00 am - 3:00 pm)' },
    { value: 'cws-shift-c', name: 'CWS - Shift C (10:00 am - 7:00 pm)' },
    { value: 'nss-shift-a', name: 'NSS - Shift A (default) (10:00 pm - 6:00 am)' },
    { value: 'nss-shift-b', name: 'NSS - Shift B (9:00 pm - 6:00 am)' },
    { value: 'nss-shift-c', name: 'NSS - Shift C (10:00 pm - 7:00 am)' },
    { value: 'nss-shift-d', name: 'NSS - Shift D (2:00 am - 11:00 am)' },
    { value: 'nss-shift-e', name: 'NSS - Shift E (11:00 pm - 8:0 0am)' }
  ]

  const departmentOptions: Array<any> = [
    { value: '--', name: '--' },
    { value: 'internal', name: 'Internal' },
    { value: 'client', name: 'Client' }
  ]

  const tshirtSizes: Array<any> = [
    { value: '--', name: '--' },
    { value: 'xs', name: 'XS' },
    { value: 's', name: 'S' },
    { value: 'm', name: 'M' },
    { value: 'l', name: 'L' },
    { value: 'xl', name: 'XL' },
    { value: 'xxl', name: 'XXL' },
    { value: 'xxxl', name: 'XXXL' }
  ]

  const resignationType: Array<any> = [
    { value: '--', name: '--' },
    { value: 'voluntary', name: 'Voluntary' },
    { value: 'fired', name: 'Fired' },
    { value: 'layoff', name: 'Layoff' }
  ]

  const leavingOptions: Array<any> = [
    { value: '--', name: '--' },
    { value: 'personal_family', name: 'Personal Family' },
    { value: 'migration', name: 'Migration' },
    { value: 'sickness', name: 'Sickness' },
    { value: 'career_progression', name: 'Career Progression' },
    { value: 'shift_schedule', name: 'Shift Schedule' },
    { value: 'compensation', name: 'Compensation' },
    { value: 'location', name: 'Location' },
    { value: 'performance', name: 'Performance' },
    { value: 'others', name: 'Others' }
  ]

  const relationshipOptions: Array<any> = [
    { value: '--', name: '--' },
    { value: 'parent', name: 'Parent' },
    { value: 'spouse', name: 'Spouse' },
    { value: 'aunt', name: 'Aunt' },
    { value: 'uncle', name: 'Uncle' },
    { value: 'sibling', name: 'Sibling' },
    { value: 'cousin', name: 'Cousin' },
    { value: 'friend', name: 'Friend' }
  ]

  const emergencyContactOptions: Array<any> = [
    { value: null, name: '--' },
    { value: 1, name: 'Yes' },
    { value: 0, name: 'No' }
  ]

  const getUnitsOptions: Array<any> = [
    { value: null, name: "--" },
    { value: "credits", name: "Credits" },
    { value: "days", name: "Days" },
  ]

  const getSelectedNationalityFlag = (citizenship: any) => {
    try {
      return findFlagUrlByNationality(citizenship == null ? defaultCitizenship : citizenship)
    } catch (err) {
      console.log(err)
    }
  }

  const getSelectedCountryFlag = (country: any) => {
    try {
      return findFlagUrlByCountryName(country == '' ? defaultCountry : country)
    } catch (err) {
      console.log(err)
    }
  }

  const getStatesByCountry = async (country: any) => {
    const result = countries.find((i) => i.name == country)

    const config = {
      method: 'get',
      url: `https://api.countrystatecity.in/v1/countries/${result?.iso2}/states`,
      headers: {
        'X-CSCAPI-KEY': 'N1VwRzZ5VkhXYzREM2ZyYU5MMUlSM3d0OE1SdUVJaXc4RXptajNRcA=='
      }
    }

    return await axios(config)
  }

  const extractPositionInUser = (user: any) => {
    const positions = user.positions
    let position = null
    if (positions && positions.length > 0) {
      position = [...positions].sort((a, b) => b.primary - a.primary)[0]
    }
    return user.profile.role || position?.title || 'Unassigned'
  }


  const huddleOverallAttendance = (huddleReports: any) => {
     if(huddleReports.length > 0){
      let attendanceRate = 0
       huddleReports.map((report: any) => {
        
          attendanceRate += (report.present_huddle_attendance_count / report.completed_huddle_session_count) * 100 || 0
          
       })
      
       attendanceRate = attendanceRate / huddleReports.length
      
       return Math.round((attendanceRate + Number.EPSILON) * 100) / 100
     }
  }

  

  

  return {
    civilStatus,
    gender,
    defaultCitizenship,
    bloodType,
    addresses,
    relationshipOptions,
    emergencyContactOptions,
    workLocations,
    employmentCategories,
    employmentStatuses,
    shiftSchedules,
    departmentOptions,
    tshirtSizes,
    resignationType,
    leavingOptions,
    getUnitsOptions,

    getSelectedNationalityFlag,
    getSelectedCountryFlag,
    getStatesByCountry,
    extractPositionInUser,
    huddleOverallAttendance
  }
}
