/**
 * @param {number} n
 * @return {number}
 */
var subtractProductAndSum = function(n) {
    let p=1;
    let s=0;
    while(n>0){
        let x=n%10;
        p*=x;
        s+=x;
        n=Math.floor(n/10);
    }
    return p-s;
};