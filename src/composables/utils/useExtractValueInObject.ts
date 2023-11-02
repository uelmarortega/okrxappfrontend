export default function useExtractValueInObject() {

    const extractValueInNestedObject = (obj: any, text:string, out={}) => {
        try{
            let ObjContainer = out
            if( obj === null){
                return  out
            }
                Object.keys(obj).forEach(key => {
                if (typeof obj[key] == 'object') {
                    ObjContainer = extractValueInNestedObject(obj[key], text, ObjContainer) 
                } else {
                   if(key === text){
                    ObjContainer = obj[text]
                    }
                    }
                })
                return ObjContainer
         
        }catch (err) {
            console.log(err)
        }

    }

    return{
        extractValueInNestedObject
    }


}