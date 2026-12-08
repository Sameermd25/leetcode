/**
 * @param {number} n
 * @return {number}
 */
var tribonacci = function(n) {
    if(n<=1) return n
    let T0=0;
    let T1=1
    let T2=1;
    for(let i=3;i<=n;i++){
        let sum=T0+T1+T2;
        T0=T1;
        T1=T2;
        T2=sum
    }
    return T2;
};