/**
 * @param {number} n
 * @return {number}
 */
var sumOfMultiples = function(n) {
    if(n<3) return 0;
    let res=0;
    for(let i=3;i<=n;i++){
        if(i%3==0 || i%5==0 || i%7==0){
            res+=i;
        }
    }
    return res
};