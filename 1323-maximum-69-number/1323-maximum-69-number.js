/**
 * @param {number} num
 * @return {number}
 */
var maximum69Number  = function(num) {
    let str=num.toString()
    let res=""
    let swap=true;
    for(let i=0;i<str.length;i++){
        if(str[i]=="6" && swap){
            res+="9";
            swap=false
        }
        else{
            res+=str[i]
        }
    }
    return Number(res)
};