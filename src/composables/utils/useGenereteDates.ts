import moment from 'moment';

export default function useGenerateDates() {
    const generateDaysofMonth = (year:string, month:string) => {
        const monthDate = moment(year+'-'+month, 'YYYY-MM');
        let daysInMonth = monthDate.daysInMonth();
        const arrDays = [];
  
          while(daysInMonth) { 
            const current = moment().date(daysInMonth);
            arrDays.push(current.format('DD'));
            daysInMonth--;
          }
  
          return arrDays.reverse();

    }

    const generateYearsFromCurrent = (to:string) => {
        const years: number[] = [];
        const currentYear = moment().year(); // Get the current year
        
        const startDate = moment({year: to});

        while (startDate.year() <= currentYear) {
            years.push(startDate.year());
            startDate.add(1, 'year');
        }

        return years
    }


    return{
        generateDaysofMonth,
        generateYearsFromCurrent
    }

}
