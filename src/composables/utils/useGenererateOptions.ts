
export default function useGenerateOptions() {
    const generateOptionOneDimention = (list: any) => {
        try{
            if(list.every(entry => !Array.isArray(entry))){
                const finalList: Array<Array> = []
                list.forEach(function (value) {
                     finalList.push({value:value, name:value})
                  }); 
                return finalList
            }else{
                console.log('Array should be one dimension')
            }
        }catch (err) {
            console.log(err)
        }

    }

    return{
        generateOptionOneDimention
    }
}