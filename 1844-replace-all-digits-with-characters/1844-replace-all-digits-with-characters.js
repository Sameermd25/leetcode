/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let res="";
    for(let i=0;i<s.length;i++){
        let x=s[i]
        if(x>='0' && x<='9'){
            let t=s[i-1].charCodeAt(0)+Number(x);
            res+=String.fromCharCode(t)
            //console.log()
        }else{
            res+=x
        }
    }
    return res
};