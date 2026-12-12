/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function(n) {
    let str=n.toString(2);
    let count=0
    for(let x of str ){
        x==1 && count++
    }
    return count
};