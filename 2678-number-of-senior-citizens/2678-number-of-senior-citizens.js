/**
 * @param {string[]} details
 * @return {number}
 */
var countSeniors = function(details) {
    let res=0;
    for(let x of details){
        let age=x[11]+x[12]
        if(age>60){
            res++
        }
       
    }
    return res
};