
import { findFlagUrlByNationality, findFlagUrlByCountryName, countries } from "country-flags-svg";
import axios from "axios";

export default function useMemberUtility() {
    const civilStatus: Array<Array> = [
        { value: '--', name: "--" },
        { value: "Single", name: "Single" },
        { value: "Married", name: "Married" },
        { value: "Widowed", name: "Widowed" },
        { value: "Divorced", name: "Divorced" },
    ]

    const gender: Array<string> =[
        'Male',
        'Female'
    ]

    const defaultCitizenship: string = 'Filipino'
    const defaultCountry: string = 'Philippines'

    const bloodType: Array<Array> = [
        { value: '--', name: "--" },
        { value: "A+", name: "A+" },
        { value: "A-", name: "A-" },
        { value: "B+", name: "B+" },
        { value: "AB+", name: "AB+" },
        { value: "AB-", name: "AB-" },
        { value: "O+", name: "O+" },
        { value: "O-", name: "O-" },
        { value: "Rh+", name: "Rh+" },
        { value: "Rh-", name: "Rh-" },
      ]

    const addresses: object = {
        presentAddress: {
            street_address: "",
            municipality_city: "",
            state: "",
            region: "",
            country: "Philippines",
            country_iso: "PH",
            postal_code: "",
          },
          permanentAddress: {
            street_address: "",
            municipality_city: "",
            state: "",
            region: "",
            country: "Philippines",
            country_iso: "PH",
            postal_code: "",
          },

    }

    const resignationType: Array<Array> = [
        { value: '--', name: "--" },
        { value: "voluntary", name: "Voluntary" },
        { value: "fired", name: "Fired" },
        { value: "layoff", name: "Layoff" },
      ]

      const leavingOptions: Array<Array> = [
        { value: '--', name: "--" },
        { value: "personal_family", name: "Personal Family" },
        { value: "migration", name: "Migration" },
        { value: "sickness", name: "Sickness" },
        { value: 'career_progression', name: 'Career Progression' },
        { value: 'shift_schedule', name: 'Shift Schedule' },
        { value: 'compensation', name: 'Compensation' },
        { value: 'location', name: 'Location' },
        { value: 'performance', name: 'Performance' },
        { value: 'others', name: 'Others' },
      ]



    const getSelectedNationalityFlag = (citizenship: any) => {
        try{
            return findFlagUrlByNationality(citizenship == null ? defaultCitizenship : citizenship)
        }catch (err) {
            console.log(err)
        }

    }

    const getSelectedCountryFlag= (country: any) => {
        try{
            return findFlagUrlByCountryName(country == '' ? defaultCountry : country)
        }catch (err) {
            console.log(err)
        }

    }

    const getStatesByCountry =  async (country:any) => {
        const result = countries.find((i) => i.name == country);

            const config = {
                method: "get",
                url: `https://api.countrystatecity.in/v1/countries/${result?.iso2}/states`,
                headers: {
                  "X-CSCAPI-KEY":
                    "N1VwRzZ5VkhXYzREM2ZyYU5MMUlSM3d0OE1SdUVJaXc4RXptajNRcA==",
                },
              };
    
        
            return await axios(config)

    }

    return {
        civilStatus,
        gender,
        defaultCitizenship,
        bloodType,
        addresses,
        resignationType,
        leavingOptions,

        getSelectedNationalityFlag,
        getSelectedCountryFlag,
        getStatesByCountry
    }
}