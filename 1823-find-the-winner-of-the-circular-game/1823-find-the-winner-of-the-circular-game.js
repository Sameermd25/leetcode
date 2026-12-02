/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findTheWinner = function(n, k) {
    let x=0;
    for(let i=1;i<=n;i++){
        x=(x+k)%i
    }
    return x+1;
};