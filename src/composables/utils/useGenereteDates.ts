import { lastDayOfMonth, format, addYears } from "date-fns";

export default function useGenerateDates() {
    const generateDaysofMonth = (year:string, month:string) => {
 
        const lastDateOfTMonth =  +format(lastDayOfMonth(new Date(`${month}/1/${year}`)), 'dd')
        let startDateOfMonth = +format(new Date(`${month}/1/${year}`), 'dd')
        const arrDays = [];
  
          while(lastDateOfTMonth >= startDateOfMonth) { 
            const current = format(new Date(`${month}/${startDateOfMonth}/${year}`), 'dd');
            arrDays.push(current);
            startDateOfMonth++;
          }
  
          return arrDays;

    }

    const generateYearsFromCurrent = (to:string) => {
        const years: number[] = [];
        const currentYear = new Date().getFullYear(); // Get the current year
   
        let startDate = new Date((`1/1/${to}`));

        while (startDate.getFullYear() <= currentYear) {
            years.push(format(startDate, 'yyyy'));
            startDate = addYears(startDate, 1);
        }

        return years
    }

    const monthShort: Array = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
      ]

    return{
        generateDaysofMonth,
        generateYearsFromCurrent,
        monthShort
    }

}
