export default function useStringMath() {
  function stringMath(eq: string, callback?: (arg0: any, arg1: any) => void) {
    if (typeof eq !== 'string')
      return handleCallback(new TypeError('The [String] argument is expected.'), null)
    const mulDiv = /([+-]?\d*\.?\d+(?:e[+-]\d+)?)\s*([*/])\s*([+-]?\d*\.?\d+(?:e[+-]\d+)?)/
    const plusMin = /([+-]?\d*\.?\d+(?:e[+-]\d+)?)\s*([+-])\s*([+-]?\d*\.?\d+(?:e[+-]\d+)?)/
    const parentheses = /(\d)?\s*\(([^()]*)\)\s*/
    var current
    while (eq.search(/^\s*([+-]?\d*\.?\d+(?:e[+-]\d+)?)\s*$/) === -1) {
      eq = fParentheses(eq)
      if (eq === current) return handleCallback(new SyntaxError('The equation is invalid.'), null)
      current = eq
    }
    return handleCallback(null, +eq)

    function fParentheses(eq: string) {
      while (eq.search(parentheses) !== -1) {
        eq = eq.replace(parentheses, function (a, b, c) {
          c = fMulDiv(c)
          c = fPlusMin(c)
          return typeof b === 'string' ? b + '*' + c : c
        })
      }
      eq = fMulDiv(eq)
      eq = fPlusMin(eq)
      return eq
    }

    function fMulDiv(eq: string) {
      while (eq.search(mulDiv) !== -1) {
        eq = eq.replace(mulDiv, (a: string): any => {
            const sides: any = mulDiv.exec(a)
            const result = sides[2] === '*' ? sides[1] * sides[3] : sides[1] / sides[3]
            return result >= 0 ? '+' + result : result
          })
      }
      return eq
    }

    function fPlusMin(eq: string) {
      eq = eq.replace(/([+-])([+-])(\d|\.)/g, function (a, b, c, d) {
        return (b === c ? '+' : '-') + d
      })
      while (eq.search(plusMin) !== -1) {
        eq = eq.replace(plusMin, (a): any => {
            const sides: any = plusMin.exec(a)
            return sides[2] === '+' ? +sides[1] + +sides[3] : sides[1] - sides[3]
          })
      }
      return eq
    }

    function handleCallback(errObject: TypeError | null, result: number | null) {
      if (typeof callback !== 'function') {
        if (errObject !== null) throw errObject
      } else {
        callback(errObject, result)
      }
      return result
    }
  }

  return {
    stringMath
  }
}
