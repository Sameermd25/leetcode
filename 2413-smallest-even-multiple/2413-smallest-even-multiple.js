/**
 * @param {number} n
 * @return {number}
 */
var smallestEvenMultiple = function(n) {
    if(n%2!==0) return n*2;

    if(n>2) return n;
    else return 2
    
};