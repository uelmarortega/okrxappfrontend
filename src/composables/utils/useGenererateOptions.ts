
export default function useGenerateOptions() {
    const generateOptionOneDimention = (list: any, nullVariable?:any) => {
        try{
            if(list.every(entry => !Array.isArray(entry))){
                const finalList: Array<Array> = []
                if (typeof nullVariable !== 'undefined') {
                    finalList.push({value:nullVariable, name:nullVariable})
                  }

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